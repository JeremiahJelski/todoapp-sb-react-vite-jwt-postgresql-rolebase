package com.jertodo.todo_management.service;
import com.jertodo.todo_management.dto.UserDto;
import java.util.List;

public interface UserService {
    UserDto getUserById(Long id);
    List<UserDto> getAllUsers();
    List<UserDto> getAllManagers(); // To populate the manager dropdown
    UserDto updateUser(Long id, UserDto userDto);
    void deleteUser(Long id);
}
