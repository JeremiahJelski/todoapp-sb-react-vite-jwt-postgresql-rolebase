package com.jertodo.todo_management.mapper;

import com.jertodo.todo_management.dto.TodoDto;
import com.jertodo.todo_management.entity.TodoEntity;
import org.mapstruct.Mapper; // this method is compatible vs modelmapper which has issue with type-safety
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface TodoMapper {
    @Mapping(source = "user.id", target = "userId")
    @Mapping(source = "user.username", target = "username") // Show who owns the todo
    TodoDto mapToTodoDto(TodoEntity todoEntity);

    @Mapping(target = "user", ignore = true) // Handle user assignment in the Service layer
    TodoEntity mapToTodoEntity(TodoDto todoDto);

    List<TodoDto> mapToTodoDtoList(List<TodoEntity> todoEntities);
}
