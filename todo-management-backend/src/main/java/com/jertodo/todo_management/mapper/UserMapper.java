package com.jertodo.todo_management.mapper;

import com.jertodo.todo_management.dto.UserDto;
import com.jertodo.todo_management.entity.RoleEntity;
import com.jertodo.todo_management.entity.UserEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "managerId", source = "manager.id")
    @Mapping(target = "managerName", source = "userEntity", qualifiedByName = "mapManagerName")
    @Mapping(target = "role", expression = "java(extractRole(userEntity))")
    UserDto mapToUserDto(UserEntity userEntity);

    List<UserDto> mapToUserDtoList(List<UserEntity> userEntities);

    @Named("mapManagerName")
    default String mapManagerName(UserEntity userEntity) {
        if (userEntity.getManager() == null) {
            return null;
        }
        // Safely access fields to avoid Lazy loading issues or NPEs
        String firstName = userEntity.getManager().getFirstName();
        String lastName = userEntity.getManager().getLastName();
        return (firstName != null ? firstName : "") + " " + (lastName != null ? lastName : "");
    }

    default String extractRole(UserEntity userEntity) {
        if (userEntity.getRoles() == null || userEntity.getRoles().isEmpty()) {
            return null;
        }
        return userEntity.getRoles().iterator().next().getRoleName();
    }
}
