package com.carebridge.service;

import java.util.List;
import java.util.Map;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;

import com.carebridge.Cita;
import com.carebridge.client.MedicoHttpClient;
import com.carebridge.dto.CitaDTO;
import com.carebridge.dto.CitaEstadoRequest;
import com.carebridge.dto.CitaRequest;
import com.carebridge.enums.EstadoCita;
import com.carebridge.exception.ServiceNotFoundException;
import com.carebridge.messaging.CitaEventPublisher;
import com.carebridge.respository.CitaRepository;

import jakarta.transaction.Transactional;


@Service
public class CitaService {

    private static final Logger log = LoggerFactory.getLogger(CitaService.class);

    private final CitaRepository citaRepository;
    private final CitaEventPublisher publisher;
    private final MedicoHttpClient medicoHttpClient;

    public CitaService(CitaRepository citaRepository,
            CitaEventPublisher publisher,
            MedicoHttpClient medicoHttpClient) {
        this.citaRepository = citaRepository;
        this.publisher = publisher;
        this.medicoHttpClient = medicoHttpClient;
    }



    public List<CitaDTO> findAll() {
        return citaRepository.findAll(PageRequest.of(0, 500))
                .getContent()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public CitaDTO findById(Long id) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cita no encontrada con id: " + id));
        return toDTO(cita);
    }


    public List<CitaDTO> findByPacienteId(Long pacienteId) {
        return citaRepository.findByPacienteId(pacienteId)
                .stream()
                .map(this::toDTO)
                .toList();
    }


    public List<CitaDTO> findByMedicoId(Long medicoId) {
        return citaRepository.findByMedicoId(medicoId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    @Transactional
    public CitaDTO create(CitaRequest request) {
        Cita cita = new Cita();
        cita.setFecha(request.fecha());
        cita.setHora(request.hora());
        cita.setMotivo(request.motivo());
        cita.setEstado(EstadoCita.PROGRAMADA);
        cita.setPacienteId(request.pacienteId());
        cita.setMedicoId(request.medicoId());

        Cita saved = citaRepository.save(cita);
        publisher.publicarCitaCreada(saved.getId(), saved.getPacienteId(), saved.getMedicoId());
        return toDTO(saved);
    }

    @Transactional
    public CitaDTO update(Long id, CitaRequest request) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cita no encontrada con id: " + id));
        cita.setFecha(request.fecha());
        cita.setHora(request.hora());
        cita.setMotivo(request.motivo());
        return toDTO(citaRepository.save(cita));
    }

    @Transactional
    public CitaDTO actualizarEstado(Long id, CitaEstadoRequest request) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cita no encontrada con id: " + id));

        EstadoCita nuevoEstado = request.estado();
        if (nuevoEstado != EstadoCita.COMPLETADA && nuevoEstado != EstadoCita.CANCELADA) {
            throw new IllegalArgumentException("Solo se permite cambiar a COMPLETADA o CANCELADA");
        }

        if (cita.getEstado() != EstadoCita.PROGRAMADA) {
            throw new IllegalStateException("Solo se pueden cambiar citas en estado PROGRAMADA");
        }

        cita.setEstado(nuevoEstado);
        return toDTO(citaRepository.save(cita));
    }

    @Transactional
    public void delete(Long id) {
        if (!citaRepository.existsById(id)) {
            throw new RuntimeException("Cita no encontrada con id: " + id);
        }
        citaRepository.deleteById(id);
    }



    private CitaDTO toDTO(Cita c) {
        String nombreMedico = obtenerNombreMedico(c.getMedicoId());
        return new CitaDTO(
                c.getId(),
                c.getFecha(),
                c.getHora(),
                c.getPacienteId(),
                c.getMedicoId(),
                nombreMedico,
                c.getMotivo(),
                c.getEstado(),
                c.getDiagnostico(),
                c.getReceta(),
                c.getNotas(),
                c.getCostoConsulta(),
                c.getCoberturaPorcentaje(),
                c.getEstadoSeguroAlMomento());
    }


    @CircuitBreaker(name = "medicoClient", fallbackMethod = "obtenerNombreMedicoFallback")
    @Retry(name = "medicoClient", fallbackMethod = "obtenerNombreMedicoFallback")
    public String obtenerNombreMedico(Long medicoId) {
        if (medicoId == null) return null;
        try {
            Map<String, Object> medico = medicoHttpClient.obtenerMedicoPorId(medicoId);
            String nombre = (String) medico.get("nombre");
            String apellido = (String) medico.get("apellido");
            return ((nombre != null ? nombre : "") + " " + (apellido != null ? apellido : "")).trim();
        } catch (HttpClientErrorException.NotFound ex) {
            throw new ServiceNotFoundException("medico-service-ws", medicoId);
        }
    }


    public String obtenerNombreMedicoFallback(Long medicoId, ServiceNotFoundException ex) {
        log.debug("[CB-fallback] Médico {} no encontrado en medico-service-ws", medicoId);
        return "Médico ID:" + medicoId + " (no encontrado)";
    }

    public String obtenerNombreMedicoFallback(Long medicoId, Exception ex) {
        log.warn("[CB-fallback] medico-service-ws no disponible - medicoId={}, causa={}",
                medicoId, ex.getClass().getSimpleName() + ": " + ex.getMessage());
        return "Médico ID:" + medicoId + " (info no disponible)";
    }
}
