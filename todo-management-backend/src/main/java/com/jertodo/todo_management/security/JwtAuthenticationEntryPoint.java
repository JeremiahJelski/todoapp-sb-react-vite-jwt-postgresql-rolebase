package com.jertodo.todo_management.security;

import jakarta.annotation.Nonnull;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class JwtAuthenticationEntryPoint implements AuthenticationEntryPoint {
    @Override
    public void commence(@Nonnull HttpServletRequest request,
                         @Nonnull HttpServletResponse response,
                         @Nonnull AuthenticationException authException)
            throws IOException, ServletException {

        // Set response type to JSON
        response.setContentType("application/json");
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

        // Manually write a JSON string
        response.getWriter().write("{ \"error\": \"Unauthorized\", \"message\": \""
                + authException.getMessage() + "\" }");
    }
}
