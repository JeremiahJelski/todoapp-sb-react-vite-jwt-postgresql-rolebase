package com.jertodo.todo_management.controller;

import com.jertodo.todo_management.dto.TodoDto;
import com.jertodo.todo_management.dto.UserDto;
import com.jertodo.todo_management.service.TodoService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Configuration class was added to handle CORS globally at "../configuration/WebConfig"
//@CrossOrigin(origins = "http://localhost:3000", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.PATCH, RequestMethod.DELETE})
@RestController
@RequestMapping("api/home")
@AllArgsConstructor
public class TodoController {

    private TodoService todoService;

    // 1. CREATE: Admins & Managers only
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping
    public ResponseEntity<TodoDto> addTodo(@RequestBody TodoDto todoDto) {
        TodoDto savedTodo = todoService.addTodo(todoDto);
        return new ResponseEntity<>(savedTodo, HttpStatus.CREATED);
    }

    // 2. READ (Single): Everyone
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'USER')")
    @GetMapping("/{id}")
    public ResponseEntity<TodoDto> getTodoById(@PathVariable("id") Long id) {
        TodoDto todo = todoService.getTodoById(id);
        return ResponseEntity.ok(todo);
    }

    // 3. READ (All Personal): Everyone sees their own on home page
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'USER')")
    @GetMapping
    public ResponseEntity<List<TodoDto>> getAllTodos() {
        List<TodoDto> todosList = todoService.getAllTodos();
        return ResponseEntity.ok(todosList);
    }

    // 4. READ (Team Management): Get specific user's todos
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<TodoDto>> getTodosByUser(@PathVariable Long userId) {
        List<TodoDto> todos = todoService.getTodosByUser(userId);
        return ResponseEntity.ok(todos);
    }

    // 5. READ (Team Management): Get list of subordinates for dropdown
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @GetMapping("/subordinates")
    public ResponseEntity<List<UserDto>> getSubordinates() {
        List<UserDto> subordinates = todoService.getSubordinatesForCurrentManager();
        return ResponseEntity.ok(subordinates);
    }

    // 6. UPDATE: Admins & Managers
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<TodoDto> updateTodo(@PathVariable("id") Long id, @RequestBody TodoDto todoDto) {
        todoDto.setId(id);
        TodoDto updatedTodo = todoService.updateTodo(todoDto);
        return ResponseEntity.ok(updatedTodo);
    }

    // 7. DELETE: Admins & Managers
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTodo(@PathVariable("id") Long id) {
        todoService.deleteTodo(id);
        return ResponseEntity.ok("Todo was deleted. ID: " + id);
    }

    // 8. PATCH (Status): Everyone
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'USER')")
    @PatchMapping("/{id}/completed")
    public ResponseEntity<TodoDto> markCompletedTodo(@PathVariable("id") Long id) {
        TodoDto completeTodo = todoService.completeTodo(id);
        return ResponseEntity.ok(completeTodo);
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'USER')")
    @PatchMapping("/{id}/incomplete")
    public ResponseEntity<TodoDto> markIncompleteTodo(@PathVariable("id") Long id) {
        TodoDto incompleteTodo = todoService.incompleteTodo(id);
        return ResponseEntity.ok(incompleteTodo);
    }
}
