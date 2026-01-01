package com.jertodo.todo_management.service;

import com.jertodo.todo_management.dto.TodoDto;
import com.jertodo.todo_management.dto.UserDto;

import java.util.List;

public interface TodoService {

    TodoDto addTodo(TodoDto todoDto);

    TodoDto getTodoById(Long id);

    List<TodoDto> getAllTodos();

    TodoDto updateTodo(TodoDto todoDto);

    void deleteTodo(Long id);

    TodoDto completeTodo(Long Id);

    TodoDto incompleteTodo(Long Id);

    List<TodoDto> getTodosByUser(Long userId);

    List<UserDto> getSubordinatesForCurrentManager();
}