import React, { useEffect, useState, useCallback } from 'react';
import { getAllUsers, deleteUser } from '../services/UserService';
import { isAdminUser } from '../services/AuthService';
import Spinner from './Spinner';

const UserComponent = ({ setSelectedUserId, refreshTrigger }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const isAdmin = isAdminUser();

    const fetchUsers = useCallback(() => {
        getAllUsers().then(res => {
            let data = res.data;
            if (!isAdminUser()) {
                data = data.filter(u => u.role !== 'ROLE_ADMIN');
            }
            setUsers(data);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers, refreshTrigger]);

    const removeUser = (id) => {
        if(window.confirm("Delete User?")) {

            deleteUser(id).then(() => fetchUsers());
        }
    };

    if (loading) return <div className="text-center mt-5"><Spinner /></div>;

    return (
        <div className='container mt-4'>
            {/* Styled Title and Action Bar */}
            <div className='d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom'>
                <h2 className="fw-bold text-dark mb-0">User Management</h2>
                {isAdmin && (
                    <button 
                        className='btn btn-primary shadow-sm' 
                        data-bs-toggle="modal" 
                        data-bs-target="#addUserModal"
                    >
                        <i className="bi bi-person-plus-fill me-2"></i>Add New User
                    </button>
                )}
            </div>
            <div className="card shadow-sm border-0">
                <div className="table-responsive">
                    <table className='table table-hover mb-0'>
                        <thead className="table-light">
                            <tr>
                                <th className="ps-3">First Name</th>
                                <th className="ps-3">Last Name</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Manager</th>
                                <th>Role</th>
                                {
                                    isAdmin && 
                                    <th className="text-center pe-3">Actions</th>
                                }
                            </tr>
                        </thead>
                        <tbody>
                            {users.length > 0 ? (
                                users.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.firstName}</td>
                                        <td>{u.lastName}</td>
                                        <td>{u.username}</td>
                                        <td>{u.email}</td>
                                        <td>{u.managerName}</td>
                                        <td>
                                            <span className={`badge rounded-pill ${
                                                u.role === 'ROLE_ADMIN' ? 'bg-danger' : 
                                                u.role === 'ROLE_MANAGER' ? 'bg-success' : 'bg-info'
                                            } text-dark`}>
                                               {u.role ? u.role.replace('ROLE_', '') : 'USER'}
                                            </span>
                                        </td>
                                        {
                                            isAdmin && (
                                            <td className="text-center">
                                            {
                                                u.username !== 'admin' ? (
                                                <>
                                                <button 
                                                    className='btn btn-sm btn-info me-2' 
                                                    data-bs-toggle="modal" 
                                                    data-bs-target="#updateUserModal" 
                                                    onClick={() => setSelectedUserId(u.id)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className='btn btn-sm btn-danger' 
                                                        onClick={() => removeUser(u.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            ) : (
                                                <span className="text-muted small fst-italic">System Protected</span>
                                            )}
                                            </td>
                                        )}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={isAdmin ? "7" : "6"} className="text-center">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserComponent;