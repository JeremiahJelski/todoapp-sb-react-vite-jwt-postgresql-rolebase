package com.jertodo.todo_management.security;

import com.jertodo.todo_management.entity.UserEntity;
import com.jertodo.todo_management.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String usernameOrEmail) throws UsernameNotFoundException {

        // 1. Fetch user from DB
        UserEntity user = userRepository.findByUsernameOrEmail(usernameOrEmail, usernameOrEmail)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found with username or email: " + usernameOrEmail));

        // 2. Map RoleEntity to GrantedAuthority
        // IMPORTANT: We ensure the role has the "ROLE_" prefix if it's not already in the DB
        Set<GrantedAuthority> authorities = user.getRoles().stream()
                .map((role) -> {
                    String roleName = role.getRoleName();
                    if (!roleName.startsWith("ROLE_")) {
                        roleName = "ROLE_" + roleName;
                    }
                    return new SimpleGrantedAuthority(roleName);
                })
                .collect(Collectors.toSet());

        // 3. Return the Spring Security User object
        return new org.springframework.security.core.userdetails.User(
                user.getUsername(), // Use the actual username from the DB entity
                user.getPassword(),
                authorities
        );
    }
}
