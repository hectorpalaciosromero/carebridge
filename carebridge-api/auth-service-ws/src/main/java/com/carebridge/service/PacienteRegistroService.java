package com.carebridge.service;

import com.carebridge.Paciente;
import com.carebridge.Role;
import com.carebridge.User;
import com.carebridge.dto.SignupPacienteRequest;
import com.carebridge.enums.ERole;
import com.carebridge.repository.PacienteRepository;
import com.carebridge.repository.RoleRepository;
import com.carebridge.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;


@Service
public class PacienteRegistroService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PacienteRepository pacienteRepository;
    private final PasswordEncoder encoder;

    public PacienteRegistroService(UserRepository userRepository,
            RoleRepository roleRepository,
            PacienteRepository pacienteRepository,
            PasswordEncoder encoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.pacienteRepository = pacienteRepository;
        this.encoder = encoder;
    }

    @Transactional
    public void registrar(SignupPacienteRequest req) {

        if (userRepository.existsByUsername(req.getUsername())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Error: El nombre de usuario ya está en uso.");
        }
        if (userRepository.existsByEmail(req.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Error: El correo electrónico ya está registrado.");
        }

        User user = new User(
                req.getUsername(),
                req.getEmail(),
                encoder.encode(req.getPassword()));

        Role pacienteRole = roleRepository.findByName(ERole.ROLE_PACIENTE)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.INTERNAL_SERVER_ERROR,
                        "Error: El rol PACIENTE no está configurado en la base de datos."));

        Set<Role> roles = new HashSet<>();
        roles.add(pacienteRole);
        user.setRoles(roles);

        User savedUser = userRepository.save(user);

        Paciente paciente = new Paciente();
        paciente.setUsuarioId(savedUser.getId());
        paciente.setNombre(req.getNombre() != null ? req.getNombre() : "");
        paciente.setApellido(req.getApellido() != null ? req.getApellido() : "");
        paciente.setNumeroIdentificacion(req.getNumeroIdentificacion());

        if (req.getFechaNacimiento() != null && !req.getFechaNacimiento().isBlank()) {
            paciente.setFechaNacimiento(LocalDate.parse(req.getFechaNacimiento()));
        }

        paciente.setTelefono(req.getTelefono());
        paciente.setDireccion(req.getDireccion());

        pacienteRepository.save(paciente);
    }
}
