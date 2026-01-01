package com.jertodo.todo_management.service.Impl;

import com.jertodo.todo_management.dto.TodoDto;
import com.jertodo.todo_management.dto.UserDto;
import com.jertodo.todo_management.entity.TodoEntity;
import com.jertodo.todo_management.entity.UserEntity;
import com.jertodo.todo_management.exception.ResourceNotFoundException;
import com.jertodo.todo_management.mapper.TodoMapper;
import com.jertodo.todo_management.mapper.UserMapper;
import com.jertodo.todo_management.repository.TodoRepository;
import com.jertodo.todo_management.repository.UserRepository;
import com.jertodo.todo_management.service.TodoService;
import lombok.AllArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class TodoServiceImpl implements TodoService {

    private final TodoRepository todoRepository;
    private final TodoMapper todoMapper;
    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Override
    @Transactional
    public TodoDto addTodo(TodoDto todoDto) {
        TodoEntity todoEntity = todoMapper.mapToTodoEntity(todoDto);

        Long userIdToAssign;

        if (todoDto.getUserId() != null) {
            // If a specific user was selected in the dropdown
            userIdToAssign = todoDto.getUserId();
        } else {
            // If "Myself" was selected, get the ID of the person logged in
            String currentUsername = SecurityContextHolder.getContext().getAuthentication().getName();
            UserEntity currentUser = userRepository.findByUsername(currentUsername)
                    .orElseThrow(() -> new ResourceNotFoundException("Logged in user not found: " + currentUsername));
            userIdToAssign = currentUser.getId();
        }

        UserEntity user = userRepository.findById(userIdToAssign)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userIdToAssign));

        todoEntity.setUser(user);

        // 4. Save and return
        TodoEntity savedTodo = todoRepository.save(todoEntity);
        return todoMapper.mapToTodoDto(savedTodo);
    }

    @Override
    public TodoDto getTodoById(Long id) {
        // Use ResourceNotFoundException instead of RuntimeException
        TodoEntity todoEntity = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));
        return todoMapper.mapToTodoDto(todoEntity);
    }

    @Override
    public List<TodoDto> getAllTodos() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();

        // This calls findByUserUsername(username)
        List<TodoEntity> todos = todoRepository.findByUserUsername(username);

        return todoMapper.mapToTodoDtoList(todos);
    }

    @Override
    public List<TodoDto> getTodosByUser(Long userId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = auth.getName();
        boolean isAdmin = auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        List<TodoEntity> todos;
        if (isAdmin) {
            // Admins can see anyone's todos by ID
            todos = todoRepository.findByUserId(userId);
        } else {
            // Managers only see if the user is assigned to them
            todos = todoRepository.findSubordinateTodos(userId, currentUsername);
            todos = todoRepository.findSubordinateTodos(userId, currentUsername);
        }
        return todoMapper.mapToTodoDtoList(todos);
    }

    public List<UserDto> getSubordinatesForCurrentManager() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        // Check if logged-in user is an admin (should see all users)
        boolean isAdmin =  auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        List<UserEntity> users;

        if (isAdmin) {
            users = userRepository.findAll();
        } else {
            users = userRepository.findSubordinatesByManagerUsername(username);
        }

        return userMapper.mapToUserDtoList(users);
    }

    @Override
    @Transactional
    public TodoDto updateTodo(TodoDto todoDto) {
        TodoEntity existingTodo = todoRepository.findById(todoDto.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found"));

        existingTodo.setTitle(todoDto.getTitle());
        existingTodo.setDescription(todoDto.getDescription());
        existingTodo.setCompleted(todoDto.isCompleted());

        // If the Admin/Manager changed the owner:
        if(todoDto.getUserId() != null) {
            UserEntity user = userRepository.findById(todoDto.getUserId())
                    .orElseThrow(() -> new ResourceNotFoundException("User not found"));
            existingTodo.setUser(user);
        }

        TodoEntity updatedTodo = todoRepository.save(existingTodo);
        return todoMapper.mapToTodoDto(updatedTodo);
    }

    @Override
    @Transactional
    public void deleteTodo(Long id) {
        // Check existence to throw a 404 instead of a 500 if the ID is wrong
        TodoEntity todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));
        todoRepository.delete(todo);
    }

    @Override
    @Transactional
    public TodoDto completeTodo(Long id) {
        TodoEntity todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));
        todo.setCompleted(Boolean.TRUE);
        TodoEntity updatedTodo = todoRepository.save(todo);
        return todoMapper.mapToTodoDto(updatedTodo);
    }

    @Override
    @Transactional
    public TodoDto incompleteTodo(Long id) {
        TodoEntity todo = todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));
        todo.setCompleted(Boolean.FALSE);
        TodoEntity updatedTodo = todoRepository.save(todo);
        return todoMapper.mapToTodoDto(updatedTodo);
    }
}