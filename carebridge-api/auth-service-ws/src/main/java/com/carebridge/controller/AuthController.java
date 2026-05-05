package com.carebridge.controller;

import com.carebridge.Paciente;
import com.carebridge.Role;
import com.carebridge.User;
import com.carebridge.dto.JwtResponse;
import com.carebridge.dto.LoginRequest;
import com.carebridge.dto.MessageResponse;
import com.carebridge.dto.SignupRequest;
import com.carebridge.dto.SignupPacienteRequest;
import com.carebridge.enums.ERole;
import com.carebridge.repository.PacienteRepository;
import com.carebridge.repository.RoleRepository;
import com.carebridge.repository.UserRepository;
import com.carebridge.security.jwt.JwtUtils;
import com.carebridge.security.services.UserDetailsImpl;
import com.carebridge.security.services.UserDetailsServiceImpl;
import com.carebridge.service.PacienteRegistroService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "JWT authentication — login, registration, token refresh")
public class AuthController {

        private final AuthenticationManager authenticationManager;
        private final UserRepository userRepository;
        private final RoleRepository roleRepository;
        private final PacienteRepository pacienteRepository;
        private final UserDetailsServiceImpl userDetailsService;
        private final PasswordEncoder encoder;
        private final JwtUtils jwtUtils;
        private final PacienteRegistroService pacienteRegistroService;

        public AuthController(AuthenticationManager authenticationManager,
                              UserRepository userRepository,
                              RoleRepository roleRepository,
                              PacienteRepository pacienteRepository,
                              UserDetailsServiceImpl userDetailsService,
                              PasswordEncoder encoder,
                              JwtUtils jwtUtils,
                              PacienteRegistroService pacienteRegistroService) {
                this.authenticationManager = authenticationManager;
                this.userRepository = userRepository;
                this.roleRepository = roleRepository;
                this.pacienteRepository = pacienteRepository;
                this.userDetailsService = userDetailsService;
                this.encoder = encoder;
                this.jwtUtils = jwtUtils;
                this.pacienteRegistroService = pacienteRegistroService;
        }


        @PostMapping("/login")
        @Operation(summary = "Authenticate user", description = "Returns JWT token with userId and roles")
        public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
                Authentication authentication = authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(
                                                loginRequest.getUsername(), loginRequest.getPassword()));

                SecurityContextHolder.getContext().setAuthentication(authentication);
                String jwt = jwtUtils.generateJwtToken(authentication);

                UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
                List<String> roles = userDetails.getAuthorities()
                                .stream()
                                .map(item -> item.getAuthority())
                                .collect(Collectors.toList());

                if (roles.contains("ROLE_PACIENTE")) {
                        pacienteRepository.findByUsuarioId(userDetails.getId()).orElseGet(() -> {
                                Paciente paciente = new Paciente();
                                paciente.setUsuarioId(userDetails.getId());
                                paciente.setNombre(userDetails.getUsername());
                                paciente.setApellido("");
                                return pacienteRepository.save(paciente);
                        });
                }

                return ResponseEntity.ok(
                                new JwtResponse(
                                                jwt,
                                                userDetails.getId(),
                                                userDetails.getUsername(),
                                                userDetails.getEmail(),
                                                roles));
        }


        @PostMapping("/register")
        @Operation(summary = "Register patient", description = "Creates user with ROLE_PACIENTE + patient profile in a single transaction")
        @Transactional
        public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signUpRequest) {

                if (userRepository.existsByUsername(signUpRequest.getUsername())) {
                        return ResponseEntity.badRequest()
                                        .body(new MessageResponse("Error: El nombre de usuario ya está en uso."));
                }

                if (userRepository.existsByEmail(signUpRequest.getEmail())) {
                        return ResponseEntity.badRequest()
                                        .body(new MessageResponse("Error: El correo electrónico ya está registrado."));
                }

                User user = new User(
                                signUpRequest.getUsername(),
                                signUpRequest.getEmail(),
                                encoder.encode(signUpRequest.getPassword()));

                Set<Role> roles = new HashSet<>();
                Role pacienteRole = roleRepository.findByName(ERole.ROLE_PACIENTE)
                                .orElseThrow(() -> new RuntimeException("Error: Role PACIENTE no encontrado."));
                roles.add(pacienteRole);

                user.setRoles(roles);
                User savedUser = userRepository.save(user);

                Paciente paciente = new Paciente();
                paciente.setUsuarioId(savedUser.getId());

                paciente.setNombre(signUpRequest.getNombre() != null ? signUpRequest.getNombre() : "");
                paciente.setApellido(signUpRequest.getApellido() != null ? signUpRequest.getApellido() : "");
                paciente.setNumeroIdentificacion(signUpRequest.getNumeroIdentificacion());

                if (signUpRequest.getFechaNacimiento() != null && !signUpRequest.getFechaNacimiento().isBlank()) {
                        paciente.setFechaNacimiento(LocalDate.parse(signUpRequest.getFechaNacimiento()));
                }

                paciente.setTelefono(signUpRequest.getTelefono());
                paciente.setDireccion(signUpRequest.getDireccion());

                pacienteRepository.save(paciente);

                return ResponseEntity.ok(new MessageResponse("¡Usuario registrado exitosamente!"));
        }


        @PostMapping("/register-paciente")
        @Operation(summary = "Public patient self-registration", description = "No token required. Creates user + patient profile.")
        public ResponseEntity<?> registerPacientePublico(
                        @Valid @RequestBody SignupPacienteRequest request) {
                pacienteRegistroService.registrar(request);
                return ResponseEntity.ok(
                                new MessageResponse("¡Paciente registrado exitosamente! Ya puedes iniciar sesión."));
        }


        @PostMapping("/admin/register-paciente")
        @Operation(summary = "Admin patient registration", description = "Requires ROLE_ADMIN. Same body as public registration.")
        @PreAuthorize("hasRole('ADMIN')")
        public ResponseEntity<?> registerPacienteAdmin(
                        @Valid @RequestBody SignupPacienteRequest request) {
                pacienteRegistroService.registrar(request);
                return ResponseEntity.ok(
                                new MessageResponse("Paciente registrado por administrador exitosamente."));
        }


        @PostMapping("/refresh")
        @Operation(summary = "Refresh JWT token", description = "Returns a new JWT with extended expiration. Requires valid Bearer token.")
        public ResponseEntity<?> refreshToken(HttpServletRequest request) {
                String authHeader = request.getHeader("Authorization");

                if (authHeader != null && authHeader.startsWith("Bearer ")) {
                        String jwt = authHeader.substring(7);

                        if (jwtUtils.validateJwtToken(jwt)) {
                                String username = jwtUtils.getUserNameFromJwtToken(jwt);
                                UserDetails userDetails = userDetailsService.loadUserByUsername(username);

                                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                                                userDetails, null, userDetails.getAuthorities());

                                String newJwt = jwtUtils.generateJwtToken(authentication);

                                return ResponseEntity.ok(
                                                new JwtResponse(
                                                                newJwt,
                                                                ((UserDetailsImpl) userDetails).getId(),
                                                                userDetails.getUsername(),
                                                                ((UserDetailsImpl) userDetails).getEmail(),
                                                                userDetails.getAuthorities()
                                                                                .stream()
                                                                                .map(item -> item.getAuthority())
                                                                                .collect(Collectors.toList())));
                        }
                }
                return ResponseEntity.badRequest()
                                .body(new MessageResponse("Error: Token inválido, expirado o no proporcionado"));
        }
}
