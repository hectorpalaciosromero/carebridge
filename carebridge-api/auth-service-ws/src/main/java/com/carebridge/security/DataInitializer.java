package com.carebridge.security;

import com.carebridge.Role;
import com.carebridge.User;
import com.carebridge.enums.ERole;
import com.carebridge.repository.RoleRepository;
import com.carebridge.repository.UserRepository;
import java.util.Set;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private static final String ADMIN_USERNAME = "admin";
    private static final String ADMIN_EMAIL    = "admin@carebridge.com";
    private static final String ADMIN_DEFAULT_PASSWORD = "Admin1234!";

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            RoleRepository roleRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.roleRepository  = roleRepository;
        this.userRepository  = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        crearRolSiNoExiste(ERole.ROLE_ADMIN);
        crearRolSiNoExiste(ERole.ROLE_MEDICO);
        crearRolSiNoExiste(ERole.ROLE_PACIENTE);

        Role adminRole = roleRepository.findByName(ERole.ROLE_ADMIN)
                .orElseThrow(() -> new RuntimeException("Role ADMIN no encontrado"));

        if (userRepository.findByUsername(ADMIN_USERNAME).isEmpty()) {
            User admin = new User(
                    ADMIN_USERNAME,
                    ADMIN_EMAIL,
                    passwordEncoder.encode(ADMIN_DEFAULT_PASSWORD));
            admin.setRoles(Set.of(adminRole));
            userRepository.save(admin);
            log.info("Usuario ADMIN creado: username={}", ADMIN_USERNAME);
        } else {
            log.info("Usuario ADMIN ya existe - sin cambios.");
        }
    }

    private void crearRolSiNoExiste(ERole nombre) {
        if (roleRepository.findByName(nombre).isEmpty()) {
            roleRepository.save(new Role(nombre));
            log.info("Rol creado: {}", nombre.name());
        }
    }
}
