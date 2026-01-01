package com.jertodo.todo_management.repository;

import com.jertodo.todo_management.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;


public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByUsername(String username);
    Optional<UserEntity> findByUsernameOrEmail(String username, String email);
    Boolean existsByEmail(String email);
    Boolean existsByUsername(String username);

    // Useful for the Admin UI to see all Managers or all Users
    @Query("SELECT u FROM UserEntity u JOIN u.roles r WHERE r.roleName = :roleName")
    List<UserEntity> findByRoleName(@Param("roleName") String roleName);

    // Returns the list of users assigned to a specific manager for the dropdown
    @Query("SELECT u FROM UserEntity u WHERE u.manager.username = :managerUsername")
    List<UserEntity> findSubordinatesByManagerUsername(@Param("managerUsername") String managerUsername);
}
