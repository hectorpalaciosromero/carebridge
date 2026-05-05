package com.carebridge.service;

import com.carebridge.HorarioAtencion;
import com.carebridge.Medico;
import com.carebridge.Role;
import com.carebridge.User;
import com.carebridge.dto.MedicoDTO;
import com.carebridge.enums.ERole;
import com.carebridge.enums.Especialidad;
import com.carebridge.messaging.MedicoEventPublisher;
import com.carebridge.repository.MedicoRepository;
import com.carebridge.repository.RoleRepository;
import com.carebridge.repository.UserRepository;

import org.springframework.data.domain.PageRequest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.Set;

@Service
public class MedicoService {

    private final MedicoRepository medicoRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final MedicoEventPublisher publisher;

    public MedicoService(MedicoRepository medicoRepository,
                         UserRepository userRepository,
                         RoleRepository roleRepository,
                         PasswordEncoder passwordEncoder,
                         MedicoEventPublisher publisher) {
        this.medicoRepository = medicoRepository;
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.publisher = publisher;
    }


    public List<Medico> findAll() {
        return medicoRepository.findAll(PageRequest.of(0, 500)).getContent();
    }

    public Optional<Medico> findById(Long id) {
        return medicoRepository.findById(id);
    }

    @Transactional
    public void deleteById(Long id) {
        Optional<Medico> medicoOpt = medicoRepository.findById(id);
        
        if (medicoOpt.isPresent()) {
            Medico medico = medicoOpt.get();
            Long userId = medico.getUserId();

            medicoRepository.deleteById(id);


            if (userId != null) {
                userRepository.deleteById(userId);
            }


            publisher.publicarEvento("ELIMINADO", id);
        }
    }

    public boolean existsById(Long id) {
        return medicoRepository.existsById(id);
    }

    public long contarMedicos() {
        return medicoRepository.count();
    }


    public boolean existsByNumeroLicencia(String numeroLicencia) {
        if (numeroLicencia == null)
            return false;
        return medicoRepository.existsByNumeroLicencia(numeroLicencia.trim());
    }

    public boolean existsByNumeroLicenciaAndIdNot(String numeroLicencia, Long id) {
        if (numeroLicencia == null)
            return false;
        return medicoRepository.existsByNumeroLicenciaAndIdNot(numeroLicencia.trim(), id);
    }

    public List<Medico> findByEspecialidad(String especialidadStr) {
        if (especialidadStr == null)
            return Collections.emptyList();
        try {
            Especialidad esp = Especialidad.valueOf(especialidadStr.trim().toUpperCase(Locale.ROOT));
            return medicoRepository.findByEspecialidad(esp);
        } catch (IllegalArgumentException ex) {
            return Collections.emptyList();
        }
    }

    public Optional<Medico> findByUserId(Long userId) {
        return medicoRepository.findByUserId(userId);
    }

    @Transactional
    public Medico registrarMedico(MedicoDTO dto) {


        if (dto.usuario() == null
                || dto.usuario().username() == null || dto.usuario().username().isBlank()
                || dto.usuario().password() == null || dto.usuario().password().isBlank()) {
            throw new IllegalArgumentException("El username y la contraseña del usuario son obligatorios");
        }
        if (dto.email() == null || dto.email().isBlank()) {
            throw new IllegalArgumentException("El email del médico es obligatorio");
        }


        if (userRepository.existsByUsername(dto.usuario().username().trim())) {
            throw new IllegalArgumentException(
                    "El nombre de usuario '" + dto.usuario().username() + "' ya está en uso");
        }
        if (userRepository.existsByEmail(dto.email().trim())) {
            throw new IllegalArgumentException("El email '" + dto.email() + "' ya está registrado");
        }
        String lic = dto.numeroLicencia() != null ? dto.numeroLicencia().trim() : null;
        if (lic == null || lic.isBlank()) {
            throw new IllegalArgumentException("El número de licencia es obligatorio");
        }
        if (medicoRepository.existsByNumeroLicencia(lic)) {
            throw new IllegalArgumentException("El número de licencia '" + lic + "' ya está registrado");
        }

        User user = new User(
                dto.usuario().username().trim(),
                dto.email().trim(),
                passwordEncoder.encode(dto.usuario().password()));

        Role rolMedico = roleRepository.findByName(ERole.ROLE_MEDICO)
                .orElseThrow(() -> new RuntimeException("Error: Rol ROLE_MEDICO no encontrado en la BD"));

        Set<Role> roles = new HashSet<>();
        roles.add(rolMedico);
        user.setRoles(roles);

        User savedUser = userRepository.save(user);

        Medico medico = new Medico();
        medico.setNombre(dto.nombre());
        medico.setApellido(dto.apellido());
        medico.setNumeroLicencia(lic);
        medico.setTelefono(dto.telefono());
        medico.setEmail(dto.email().trim());
        medico.setEspecialidad(dto.especialidad());
        medico.setEstado(dto.estado());
        medico.setDisponible(dto.disponible());
        medico.setTarifaConsulta(dto.tarifaConsulta());
        medico.setUserId(savedUser.getId());

        if (dto.horarios() != null && !dto.horarios().isEmpty()) {
            dto.horarios().forEach(hDto -> {
                HorarioAtencion horario = new HorarioAtencion();
                horario.setDia(hDto.dia());
                horario.setHoraInicio(hDto.horaInicio());
                horario.setHoraFin(hDto.horaFin());
                
                medico.addHorario(horario); 
            });
        }

        Medico saved = medicoRepository.save(medico);
        publisher.publicarEvento("CREADO", saved.getId());

        return saved;
    }


    @Transactional
    public Medico actualizarMedico(Long id, MedicoDTO dto) {
        Medico existente = medicoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Médico no encontrado"));

        String lic = dto.numeroLicencia() != null ? dto.numeroLicencia().trim() : null;
        if (lic == null || lic.isBlank()) {
            throw new IllegalArgumentException("El número de licencia es obligatorio");
        }
        if (existsByNumeroLicenciaAndIdNot(lic, id)) {
            throw new IllegalArgumentException("El número de licencia ya pertenece a otro médico");
        }

        existente.setNombre(dto.nombre());
        existente.setApellido(dto.apellido());
        existente.setNumeroLicencia(lic);
        existente.setEspecialidad(dto.especialidad());
        existente.setEmail(dto.email());
        existente.setTelefono(dto.telefono());
        existente.setEstado(dto.estado());
        existente.setDisponible(dto.disponible());
        existente.setTarifaConsulta(dto.tarifaConsulta());

        existente.getHorarios().clear();

        if (dto.horarios() != null && !dto.horarios().isEmpty()) {
            dto.horarios().forEach(hDto -> {
                HorarioAtencion nuevoHorario = new HorarioAtencion();
                nuevoHorario.setDia(hDto.dia());
                nuevoHorario.setHoraInicio(hDto.horaInicio());
                nuevoHorario.setHoraFin(hDto.horaFin());
                
                existente.addHorario(nuevoHorario); 
            });
        }

        Medico saved = medicoRepository.save(existente);
        publisher.publicarEvento("ACTUALIZADO", saved.getId());
        return saved;
    }
}
