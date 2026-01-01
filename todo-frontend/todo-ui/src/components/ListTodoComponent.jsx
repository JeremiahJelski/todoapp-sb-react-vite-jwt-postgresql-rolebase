import React, { useEffect, useState, useCallback } from 'react';
import { getAllTodos, deleteTodo, incompleteTodo, completeTodo, getSubordinates, getTodosByUser } from '../services/TodoService';
import { isAdminUser, isManagerUser } from '../services/AuthService';
import Spinner from './Spinner';

const ListTodoComponent = ({ setSelectedTodoId, refreshTrigger, setFilterUserId, filterUserId, setSubordinates, subordinates }) => {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);

    const isAdmin = isAdminUser();
    const isManager = isManagerUser();

    const listTodos = useCallback(() => {
        const apiCall = filterUserId ? getTodosByUser(filterUserId) : getAllTodos();
        
        apiCall.then((response) => {
            const sorted = response.data.sort((a, b) => 
                (a.completed === b.completed ? b.id - a.id : a.completed ? 1 : -1)
            );
            setTodos(sorted);
            setLoading(false); 
        }).catch((err) => {
            console.error("Error fetching todos:", err);
            setLoading(false);
        });
    }, [filterUserId]);

    useEffect(() => {
        listTodos();
    }, [listTodos, refreshTrigger]);

    useEffect(() => {
        if (isAdmin || isManager) {
            getSubordinates()
                .then(res => {
                    setSubordinates(res.data);
                })
                .catch(err => 
                    console.error("Error fetching subordinates:", err));
        }
    }, [isAdmin, isManager, setSubordinates]);

    const handleToggle = (todo) => {
        const action = todo.completed ? incompleteTodo(todo.id) : completeTodo(todo.id);
        action.then(() => listTodos());
    };

    const handleDelete = (id) => {
        if (window.confirm("Delete task?")) {
            deleteTodo(id).then(() => listTodos());
        }
    };

    const handleFilterChange = (e) => {
    setLoading(true); // Manually trigger spinner for filter changes
    setFilterUserId(e.target.value);
    };

    if (loading) return <div className="text-center mt-5"><Spinner /></div>;

    return (
        <div className='container mt-4'>
            {/* Filter Section */}
            <div className='d-flex justify-content-between mb-3'>
                <div className="w-50">
                    <label className="form-label small fw-bold">Filter by User:</label>
                    <select className='form-select' value={filterUserId} onChange={handleFilterChange}>
                        <option value="">My Todos</option>
                        {subordinates && subordinates.length > 0 && subordinates.map(u => (
                            <option key={u.id} value={u.id}>
                                {/* Try username first, fallback to Full Name if username is empty */}
                                {u.username || `${u.firstName} ${u.lastName}`}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="align-self-end">
                    <button className='btn btn-primary' data-bs-toggle="modal" data-bs-target="#addTodoModal">Add Todo</button>
                </div>
            </div>
            
            <div className="table-responsive">
                <table className='table table-striped table-hover border'>
                    <thead className="table-dark">
                        <tr>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {todos.length > 0 ? (
                            todos.map(todo => (
                                <tr key={todo.id}>
                                    <td className={todo.completed ? 'text-muted' : 'fw-bold'}>
                                        {todo.title}
                                    </td>
                                    <td className={todo.completed ? 'text-muted' : ''}>
                                        {todo.description}
                                    </td>
                                    <td>
                                        {todo.completed ? 
                                            <span className="badge bg-success">Completed</span> : 
                                            <span className="badge bg-warning text-dark">Pending</span>
                                        }
                                    </td>
                                    <td className="text-center">
                                        <button 
                                            className='btn btn-info btn-sm me-2' 
                                            data-bs-toggle="modal" 
                                            data-bs-target="#updateTodoModal" 
                                            onClick={() => setSelectedTodoId(todo.id)}
                                        >
                                            Edit
                                        </button>
                                        <button className='btn btn-danger btn-sm me-2' onClick={() => handleDelete(todo.id)}>
                                            Delete
                                        </button>
                                        <button 
                                            className={`btn btn-sm ${todo.completed ? 'btn-secondary' : 'btn-success'}`} 
                                            onClick={() => handleToggle(todo)}
                                        >
                                            {todo.completed ? 'Mark Incomplete' : 'Mark Complete'}
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center">No todos found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ListTodoComponent;