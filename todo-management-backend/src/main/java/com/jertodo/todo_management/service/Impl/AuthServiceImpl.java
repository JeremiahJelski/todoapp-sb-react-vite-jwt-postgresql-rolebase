package com.jertodo.todo_management.service.Impl;

import com.jertodo.todo_management.dto.JwtAuthResponse;
import com.jertodo.todo_management.dto.LoginDto;
import com.jertodo.todo_management.dto.RegisterDto;
import com.jertodo.todo_management.entity.RoleEntity;
import com.jertodo.todo_management.entity.UserEntity;
import com.jertodo.todo_management.exception.ResourceNotFoundException;
import com.jertodo.todo_management.exception.TodoAPIException;
import com.jertodo.todo_management.repository.RoleRepository;
import com.jertodo.todo_management.repository.UserRepository;
import com.jertodo.todo_management.security.JWTTokenProvider;
import com.jertodo.todo_management.service.AuthService;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;

@AllArgsConstructor
@Service
public class AuthServiceImpl implements AuthService {

    private UserRepository userRepository;
    private RoleRepository roleRepository;
    private PasswordEncoder passwordEncoder;
    private AuthenticationManager authenticationManager;
    private JWTTokenProvider jwtTokenProvider;

    @Override
    @Transactional
    public String register(RegisterDto registerDto) {

        // Check if username already exists
        if (userRepository.existsByUsername(registerDto.getUsername())) {
            throw new TodoAPIException(HttpStatus.BAD_REQUEST, "Username is already taken!");
        }

        if (userRepository.existsByEmail(registerDto.getEmail())) {
            throw new TodoAPIException(HttpStatus.BAD_REQUEST, "Email is already in use!");
        }

        UserEntity user = new UserEntity();
        user.setFirstName(registerDto.getFirstName());
        user.setLastName(registerDto.getLastName());
        user.setUsername(registerDto.getUsername());
        user.setEmail(registerDto.getEmail());
        user.setPassword(passwordEncoder.encode(registerDto.getPassword()));

        // Assign role
        String roleName = registerDto.getRole();
        if (roleName == null || roleName.isEmpty()) {
            roleName = "ROLE_USER"; // Default fallback
        }
        RoleEntity role = roleRepository.findByRoleName(roleName);

        if (role == null) {
            throw new TodoAPIException(HttpStatus.BAD_REQUEST, "Role " + roleName + " does not exist in the database.");
        }

        Set<RoleEntity> roles = new HashSet<>();
        roles.add(role);
        user.setRoles(roles);

        if (registerDto.getManagerId() != null) {
            UserEntity manager = userRepository.findById(registerDto.getManagerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Manager not found"));
            user.setManager(manager);
        }

        if (registerDto.getManagerId() != null) {
            UserEntity manager = userRepository.findById(registerDto.getManagerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Manager not found"));
            user.setManager(manager);
        }

        userRepository.save(user);
        return "User registered successfully!";
    }

    @Override
    public JwtAuthResponse login(LoginDto loginDto) {
        Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                loginDto.getUsernameOrEmail(),
                loginDto.getPassword()
        ));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String token = jwtTokenProvider.generateToken(authentication);
        Optional<UserEntity> userOptional = userRepository.findByUsernameOrEmail(loginDto.getUsernameOrEmail(),
                loginDto.getUsernameOrEmail());

        String role = null;
        if (userOptional.isPresent()) {
            UserEntity loggedInUser = userOptional.get();
            Optional<RoleEntity> optionalRole = loggedInUser.getRoles().stream().findFirst();
            if(optionalRole.isPresent()){
                RoleEntity userRole = optionalRole.get();
                role = userRole.getRoleName();
            }
        }

        JwtAuthResponse jwtAuthResponse = new JwtAuthResponse();
        jwtAuthResponse.setRole(role);
        jwtAuthResponse.setAccessToken(token);
        return jwtAuthResponse;
    }
}
