package com.carebridge.service;

import com.carebridge.client.CitaClient;
import com.carebridge.client.MedicoClient;
import com.carebridge.client.PacienteClient;
import com.carebridge.dto.CitaDTO;
import com.carebridge.dto.MedicoDTO;
import com.carebridge.dto.PacienteDTO;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Service
public class ReportesClientService {

    private static final Logger log = LoggerFactory.getLogger(ReportesClientService.class);

    private final CitaClient citaClient;
    private final MedicoClient medicoClient;
    private final PacienteClient pacienteClient;

    public ReportesClientService(CitaClient citaClient,
                                 MedicoClient medicoClient,
                                 PacienteClient pacienteClient) {
        this.citaClient = citaClient;
        this.medicoClient = medicoClient;
        this.pacienteClient = pacienteClient;
    }




    @CircuitBreaker(name = "citaClient", fallbackMethod = "listarCitasFallback")
    @Retry(name = "citaClient", fallbackMethod = "listarCitasFallback")
    public List<CitaDTO> listarCitas() {
        log.debug("[reportes] Consultando citas a cita-service-ws");
        return citaClient.listarCitas();
    }

    @CircuitBreaker(name = "citaClient", fallbackMethod = "obtenerCitaFallback")
    @Retry(name = "citaClient", fallbackMethod = "obtenerCitaFallback")
    public Optional<CitaDTO> obtenerCita(Long id) {
        try {
            return Optional.of(citaClient.obtenerCita(id));
        } catch (HttpClientErrorException.NotFound ex) {
            log.debug("[reportes] Cita {} no encontrada en cita-service-ws", id);
            return Optional.empty();
        }
    }


    public List<CitaDTO> listarCitasFallback(Exception ex) {
        log.warn("[CB citaClient] cita-service-ws no disponible - generando reporte sin citas. Causa: {}",
                ex.getClass().getSimpleName());
        return Collections.emptyList();
    }

    public Optional<CitaDTO> obtenerCitaFallback(Long id, Exception ex) {
        log.warn("[CB citaClient] cita-service-ws no disponible para cita id={}. Causa: {}", id,
                ex.getClass().getSimpleName());
        return Optional.empty();
    }




    @CircuitBreaker(name = "medicoClientR", fallbackMethod = "listarMedicosFallback")
    @Retry(name = "medicoClientR", fallbackMethod = "listarMedicosFallback")
    public List<MedicoDTO> listarMedicos() {
        log.debug("[reportes] Consultando médicos a medico-service-ws");
        return medicoClient.listarMedicos();
    }

    @CircuitBreaker(name = "medicoClientR", fallbackMethod = "obtenerMedicoFallback")
    @Retry(name = "medicoClientR", fallbackMethod = "obtenerMedicoFallback")
    public Optional<MedicoDTO> obtenerMedico(Long id) {
        try {
            return Optional.of(medicoClient.obtenerMedico(id));
        } catch (HttpClientErrorException.NotFound ex) {
            return Optional.empty();
        }
    }

    public List<MedicoDTO> listarMedicosFallback(Exception ex) {
        log.warn("[CB medicoClientR] medico-service-ws no disponible - reporte sin datos de médico. Causa: {}",
                ex.getClass().getSimpleName());
        return Collections.emptyList();
    }

    public Optional<MedicoDTO> obtenerMedicoFallback(Long id, Exception ex) {
        log.warn("[CB medicoClientR] medico-service-ws no disponible para médico id={}. Causa: {}", id,
                ex.getClass().getSimpleName());
        return Optional.empty();
    }



    @CircuitBreaker(name = "pacienteClientR", fallbackMethod = "listarPacientesFallback")
    @Retry(name = "pacienteClientR", fallbackMethod = "listarPacientesFallback")
    public List<PacienteDTO> listarPacientes() {
        log.debug("[reportes] Consultando pacientes a paciente-service-ws");
        return pacienteClient.listarPacientes();
    }

    @CircuitBreaker(name = "pacienteClientR", fallbackMethod = "obtenerPacienteFallback")
    @Retry(name = "pacienteClientR", fallbackMethod = "obtenerPacienteFallback")
    public Optional<PacienteDTO> obtenerPaciente(Long id) {
        try {
            return Optional.of(pacienteClient.obtenerPaciente(id));
        } catch (HttpClientErrorException.NotFound ex) {
            return Optional.empty();
        }
    }

    public List<PacienteDTO> listarPacientesFallback(Exception ex) {
        log.warn("[CB pacienteClientR] paciente-service-ws no disponible - reporte sin datos de paciente. Causa: {}",
                ex.getClass().getSimpleName());
        return Collections.emptyList();
    }

    public Optional<PacienteDTO> obtenerPacienteFallback(Long id, Exception ex) {
        log.warn("[CB pacienteClientR] paciente-service-ws no disponible para paciente id={}. Causa: {}", id,
                ex.getClass().getSimpleName());
        return Optional.empty();
    }
}
