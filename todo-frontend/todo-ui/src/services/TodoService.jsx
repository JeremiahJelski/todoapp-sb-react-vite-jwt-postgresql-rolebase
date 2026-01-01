import axios from 'axios';
import { getToken } from './AuthService';

const TODO_BASE_REST_API_URL = 'http://localhost:8080/api/home';

// Add a request interceptor
axios.interceptors.request.use((config) => {
    const token = getToken();
    // Do something before request is sent
    if (token) {
    config.headers['Authorization'] = token;
    }
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  });


export const getAllTodos = () => axios.get(TODO_BASE_REST_API_URL);

export const getTodo = (id) => axios.get(`${TODO_BASE_REST_API_URL}/${id}`);

export const createTodo = (todo) => axios.post(TODO_BASE_REST_API_URL, todo);

export const updateTodo = (id, todo) => axios.put(`${TODO_BASE_REST_API_URL}/${id}`, todo);

export const deleteTodo = (id, todo) => axios.delete(`${TODO_BASE_REST_API_URL}/${id}`, todo);

export const completeTodo = (id) => axios.patch(`${TODO_BASE_REST_API_URL}/${id}/completed`);

export const incompleteTodo = (id) => axios.patch(`${TODO_BASE_REST_API_URL}/${id}/incomplete`);

export const getSubordinates = () => axios.get(TODO_BASE_REST_API_URL + '/subordinates');

export const getTodosByUser = (userId) => axios.get(TODO_BASE_REST_API_URL + '/user/' + userId);

export const saveTodo = (todo) => axios.post(TODO_BASE_REST_API_URL, todo);
