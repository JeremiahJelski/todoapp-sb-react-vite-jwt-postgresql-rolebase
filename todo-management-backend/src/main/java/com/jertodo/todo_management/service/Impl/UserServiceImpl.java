package com.jertodo.todo_management.service.Impl;

import com.jertodo.todo_management.dto.UserDto;
import com.jertodo.todo_management.entity.RoleEntity;
import com.jertodo.todo_management.entity.UserEntity;
import com.jertodo.todo_management.exception.ResourceNotFoundException;
import com.jertodo.todo_management.mapper.UserMapper;
import com.jertodo.todo_management.repository.RoleRepository;
import com.jertodo.todo_management.repository.UserRepository;
import com.jertodo.todo_management.service.UserService;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@AllArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final RoleRepository roleRepository;

    @Override
    @Transactional
    public UserDto getUserById(Long id) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return userMapper.mapToUserDto(user);
    }

    @Override
    @Transactional
    public List<UserDto> getAllUsers() {
        List<UserEntity> users = userRepository.findAll();
        return userMapper.mapToUserDtoList(users);
    }

    @Override
    public List<UserDto> getAllManagers() {
        // Uses your @Query method to find users with ROLE_MANAGER
        List<UserEntity> managers = userRepository.findByRoleName("ROLE_MANAGER");
        return userMapper.mapToUserDtoList(managers);
    }

    @Override
    @Transactional
    public UserDto updateUser(Long id, UserDto userDto) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if ("admin".equalsIgnoreCase(user.getUsername())) {
            throw new RuntimeException("System Admin cannot be modified or deleted.");
        }

        // 1. Update basic fields
        user.setFirstName(userDto.getFirstName());
        user.setLastName(userDto.getLastName());
        user.setUsername(userDto.getUsername());
        user.setEmail(userDto.getEmail());

        // 2. Role logic (This is what triggered your DELETE/INSERT in the logs)
        if (userDto.getRole() != null) {
            RoleEntity newRole = roleRepository.findByRoleName(userDto.getRole());
            if (newRole != null) {
                Set<RoleEntity> roles = new HashSet<>();
                roles.add(newRole);
                user.setRoles(roles);
            }
        }

        // 3. Manager logic
        if (userDto.getManagerId() != null) {
            UserEntity manager = userRepository.findById(userDto.getManagerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Manager not found"));
            user.setManager(manager);
        } else {
            user.setManager(null);
        }

        // 4. PASSWORD LOGIC - DO THIS LAST
        if (userDto.getPassword() != null && !userDto.getPassword().trim().isEmpty()) {
            // This line is crucial. We are overwriting the old hash with a new one.
            user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        }

        // 5. FORCE THE UPDATE
        // Use saveAndFlush to force Hibernate to generate the UPDATE SQL immediately
        UserEntity updatedUser = userRepository.saveAndFlush(user);

        return userMapper.mapToUserDto(updatedUser);
    }

    @Override
    public void deleteUser(Long id) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        userRepository.delete(user);
    }
}