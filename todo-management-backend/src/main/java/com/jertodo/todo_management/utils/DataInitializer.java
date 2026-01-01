package com.jertodo.todo_management.utils;

import com.jertodo.todo_management.entity.RoleEntity;
import com.jertodo.todo_management.entity.UserEntity;
import com.jertodo.todo_management.repository.RoleRepository;
import com.jertodo.todo_management.repository.UserRepository;
import jakarta.annotation.Nullable;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.firstName}")
    private String adminFirstName;
    @Value("${app.admin.lastName}")
    private String adminLastName;
    @Value("${app.admin.username}")
    private String adminUsername;
    @Value("${app.admin.email}")
    private String adminEmail;
    @Value("${app.admin.password}")
    private String adminPassword;

    // Manual constructor for dependency injection + @Value
    // Not using @RequiredArgsConstructor from Lombok because it only creates a constructor for final fields.
    // It ignores fields marked with @Value (like username and password in this case).
    public DataInitializer(UserRepository userRepository,
                           RoleRepository roleRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(@Nullable String... args) throws Exception {
        if (roleRepository.findByRoleName("ROLE_ADMIN") == null) {
            RoleEntity adminRole = new RoleEntity();
            adminRole.setRoleName("ROLE_ADMIN");
            roleRepository.save(adminRole);
        }

        if (roleRepository.findByRoleName("ROLE_USER") == null) {
            RoleEntity userRole = new RoleEntity();
            userRole.setRoleName("ROLE_USER");
            roleRepository.save(userRole);
        }

        if (!userRepository.existsByUsername(adminUsername) &&
            !userRepository.existsByEmail(adminEmail)) {
            UserEntity admin = new UserEntity();
            admin.setFirstName(adminFirstName);
            admin.setLastName(adminLastName);

            admin.setUsername(adminUsername);
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode(adminPassword));

            Set<RoleEntity> roles = new HashSet<>();
            RoleEntity adminRole = roleRepository.findByRoleName("ROLE_ADMIN");
            roles.add(adminRole);
            admin.setRoles(roles);

            userRepository.save(admin);
            System.out.println("Default Admin User created.");
        }
    }
}
