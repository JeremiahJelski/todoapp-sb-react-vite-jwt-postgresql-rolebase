Todo Management App.

A full-stack application built with Spring Boot and React.

## 🚀 Features
* **JWT Authentication:** Secure login and registration.
* **Role-Based Access Control (RBAC):** Admin, Manager, and User roles.
* **User Management:** Admin can create, update (including password resets), and delete users.
* **Self-Referencing Hierarchy:** Users can be assigned to Managers.

## 🛠️ Tech Stack
* **Backend:** Java 17, Spring Boot, Spring Security, JPA/Hibernate, MySQL.
* **Frontend:** React, Bootstrap, Axios.

Users can see their TODOS and can mark as complete/incomplete
Managers can see their own TODOS + the TODOS associated with the USERs assigned to them.
Admins are superusers. They can see and manage all TODOS. 
Admins can register new users and assign roles.
Managers and admins can add,update,delete,complete/incomplete tasks.

PostgreSQL database:
CREATE DATABASE todo_management
WITH
OWNER = postgres
ENCODING = 'UTF8'
LOCALE_PROVIDER = 'libc'
CONNECTION LIMIT = -1
IS_TEMPLATE = False;

-- 1. Roles Table
CREATE TABLE roles (
id BIGSERIAL PRIMARY KEY,
role_name VARCHAR(50) NOT NULL UNIQUE
);

-- 2. Users Table
CREATE TABLE users (
id BIGSERIAL PRIMARY KEY,
first_name VARCHAR(255) NOT NULL,
last_name VARCHAR(255) NOT NULL,
username VARCHAR(255) NOT NULL UNIQUE,
password VARCHAR(255) NOT NULL,
email VARCHAR(255) NOT NULL UNIQUE
);

-- 3. Todos Table (Modified to include User Association)
CREATE TABLE todos (
id BIGSERIAL PRIMARY KEY,
title VARCHAR(255) NOT NULL,
description TEXT NOT NULL,
completed BOOLEAN DEFAULT FALSE,
user_id BIGINT NOT NULL,
CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. User-Roles Join Table (Many-to-Many)
CREATE TABLE user_roles (
user_id BIGINT NOT NULL,
role_id BIGINT NOT NULL,
PRIMARY KEY (user_id, role_id),
CONSTRAINT fk_ur_user FOREIGN KEY (user_id) REFERENCES users(id),
CONSTRAINT fk_ur_role FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- 5. Manager-User Assignment Table
-- This allows one user to have multiple managers and one manager to have multiple users.
CREATE TABLE user_manager_assignments (
user_id BIGINT NOT NULL,
manager_id BIGINT NOT NULL,
PRIMARY KEY (user_id, manager_id),
CONSTRAINT fk_assigned_user FOREIGN KEY (user_id) REFERENCES users(id),
CONSTRAINT fk_assigned_manager FOREIGN KEY (manager_id) REFERENCES users(id)
);

-- 6. Populate roles
INSERT INTO roles (role_name) VALUES ('ROLE_USER');
INSERT INTO roles (role_name) VALUES ('ROLE_MANAGER');
INSERT INTO roles (role_name) VALUES ('ROLE_ADMIN');


Application.properties file:
Updates for this fields (set up as local variables or in the properties file)
spring.datasource.url=${DS_URL}
spring.datasource.username=${DS_UN}
spring.datasource.password=${DS_PW}

Create these local variables for admin user which will be checked/created on build
app.admin.firstName=${TODO_ADMIN_FN}
app.admin.lastName=${TODO_ADMIN_LM}
app.admin.username=${TODO_ADMIN_USERNAME}
app.admin.email=${TODO_ADMIN_EMAIL}
app.admin.password=${TODO_ADMIN_PASS}

This local variable for jwt:
app.jwt-secret=${JWT_SECRET_KEY}
