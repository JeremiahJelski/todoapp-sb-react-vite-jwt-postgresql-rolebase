import axios from "axios";

const AUTH_REST_API_BASE_URL = "http://localhost:8080/api/auth"

export const isManagerUser = () => {
    let role = sessionStorage.getItem('role');
    return role != null && role === 'ROLE_MANAGER';
}

export const isAdminUser = () => {
    let role = sessionStorage.getItem('role');
    return role != null && role === 'ROLE_ADMIN';
}

export const registerAPICall = (registerObj) => axios.post(AUTH_REST_API_BASE_URL + '/register', registerObj);

export const loginAPICall = (usernameOrEmail, password) => axios.post(AUTH_REST_API_BASE_URL + '/login', { usernameOrEmail, password });

export const storeToken = (token) => localStorage.setItem("token", token);

export const getToken = () => localStorage.getItem("token");

export const saveLoggedInUser = (username, role) => {
    sessionStorage.setItem("authenticatedUser", username);
    sessionStorage.setItem("role", role)
    window.dispatchEvent(new Event('auth-state-change'));
}

export const isUserLoggedIn = () => {
    const username = sessionStorage.getItem("authenticatedUser");
    if (username == null) {
        return false;
    } else {
        return true;
    }
}

export const getLoggedInUser = () => {
    const username = sessionStorage.getItem("authenticatedUser");
    return username;
}

export const logout = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.dispatchEvent(new Event('auth-state-change'));
}

export const registerUser = (registerObj) => axios.post("http://localhost:8080/api/auth/register", registerObj);

export const getAllManagers = () => axios.get("http://localhost:8080/api/users/managers");