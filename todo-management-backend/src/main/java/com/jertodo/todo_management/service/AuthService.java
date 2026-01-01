package com.jertodo.todo_management.service;

import com.jertodo.todo_management.dto.JwtAuthResponse;
import com.jertodo.todo_management.dto.LoginDto;
import com.jertodo.todo_management.dto.RegisterDto;

public interface AuthService {
    String register(RegisterDto registerDto);

    JwtAuthResponse login(LoginDto loginDto);
}

