package com.jertodo.todo_management.repository;

import com.jertodo.todo_management.entity.TodoEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TodoRepository extends JpaRepository<TodoEntity, Long> {

    // Used by getAllTodos() in your Service
    List<TodoEntity> findByUserUsername(String username);

    // Ensure this query uses t.user.manager (singular)
    @Query("SELECT t FROM TodoEntity t " +
            "WHERE t.user.manager.username = :managerUsername " +
            "OR t.user.username = :managerUsername")
    List<TodoEntity> findTodosForManager(@Param("managerUsername") String managerUsername);

    // Ensure this uses t.user.manager (singular)
    @Query("SELECT t FROM TodoEntity t WHERE t.user.id = :userId AND t.user.manager.username = :managerUsername")
    List<TodoEntity> findSubordinateTodos(@Param("userId") Long userId, @Param("managerUsername") String managerUsername);

    List<TodoEntity> findByUserId(Long userId);
}
