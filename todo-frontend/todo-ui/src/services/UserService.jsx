import axios from "axios";
import { getToken } from "./AuthService";

const USER_BASE_URL_REST_API = 'http://localhost:8080/api/users';

// Interceptor
axios.interceptors.request.use(function (config) {
    config.headers['Authorization'] = getToken();
    return config;
}, function (error) {
    return Promise.reject(error);
});

export const getUserById = (id) => axios.get(USER_BASE_URL_REST_API + '/' + id);

export const getAllUsers = () => axios.get(USER_BASE_URL_REST_API );

export const deleteUser = (id) => axios.delete(`${USER_BASE_URL_REST_API}/${id}`);

export const updateUser = (id, user) => axios.put(`${USER_BASE_URL_REST_API }/${id}`, user);

export const getAllManagers = () => axios.get(USER_BASE_URL_REST_API + '/managers');

