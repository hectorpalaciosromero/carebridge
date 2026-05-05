package com.carebridge.service;

import com.carebridge.Paciente;
import com.carebridge.messaging.PacienteEventPublisher;
import com.carebridge.repository.PacienteRepository;
import com.carebridge.repository.UserRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class PacienteService {

    private final PacienteRepository pacienteRepository;
    private final UserRepository userRepository;
    private final PacienteEventPublisher publisher;

    public PacienteService(
            PacienteRepository pacienteRepository,
            UserRepository userRepository,
            PacienteEventPublisher publisher
    ) {
        this.pacienteRepository = pacienteRepository;
        this.userRepository = userRepository;
        this.publisher = publisher;
    }

    public List<Paciente> findAll() {
        return pacienteRepository.findAll(PageRequest.of(0, 500)).getContent();
    }

    public Optional<Paciente> findById(Long id) {
        return pacienteRepository.findById(id);
    }

    public Optional<Paciente> findByUsuarioId(Long userId) {
        Optional<Paciente> existente = pacienteRepository.findByUsuarioId(userId);
        if (existente.isPresent()) {
            return existente;
        }

        return userRepository.findById(userId).map(user -> {
            Paciente nuevo = new Paciente();
            nuevo.setUsuarioId(user.getId());
            nuevo.setNombre(user.getUsername());
            nuevo.setApellido("");
            return pacienteRepository.save(nuevo);
        });
    }

    @Transactional
    public Paciente save(Paciente p) {
        boolean isNew = (p.getId() == null);
        Paciente saved = pacienteRepository.save(p);
        publisher.publicarEvento(isNew ? "CREADO" : "ACTUALIZADO", saved.getId());
        return saved;
    }

    @Transactional
    public void delete(Long id) {
        Paciente paciente = pacienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Paciente no encontrado con id: " + id));

        Long usuarioId = paciente.getUsuarioId();
        pacienteRepository.delete(paciente);

        if (usuarioId != null && userRepository.existsById(usuarioId)) {
            userRepository.deleteById(usuarioId);
        }

        publisher.publicarEvento("ELIMINADO", id);
    }
}
