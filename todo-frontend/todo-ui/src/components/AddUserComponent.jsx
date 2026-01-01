import React, { useState, useEffect } from 'react';
import { registerUser, getAllManagers } from '../services/AuthService';
import { toast } from 'react-toastify';

const AddUserComponent = ({ onRefresh }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [managerId, setManagerId] = useState('');
    const [managers, setManagers] = useState([]);
    const [errorMsg, _setErrorMsg] = useState('');
    const [role, setRole] = useState('ROLE_USER');

    useEffect(() => {
        getAllManagers().then(res => setManagers(res.data)).catch(err => console.error(err));
    }, []);

    const handleSave = (e) => {
        e.preventDefault();
        const user = { firstName, lastName, username, email, password, managerId, role };
        
        registerUser(user).then(() => {
            setFirstName(''); setLastName(''); setUsername('');
            setEmail(''); setPassword(''); setManagerId('');
            toast.success("User registered successfully!");
            onRefresh(); 
        }).catch(err => console.error(err));
    }


    return (
        <div className="modal fade" id="addUserModal" tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header bg-primary text-white">
                        <h5 className="modal-title">Add New User</h5>
                        <button type="button" id="closeAddModal" className="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="modal-body">
                        {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
                        <form>
                            <div className="row mb-3">
                                <div className="col"><input type="text" placeholder="First Name" className="form-control" value={firstName} onChange={(e) => setFirstName(e.target.value)} /></div>
                                <div className="col"><input type="text" placeholder="Last Name" className="form-control" value={lastName} onChange={(e) => setLastName(e.target.value)} /></div>
                            </div>
                            <div className="mb-3"><input type="text" placeholder="Username" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} /></div>
                            <div className="mb-3"><input type="email" placeholder="Email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                            <div className="mb-3"><input type="password" placeholder="Password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
                            <div className="mb-3">            
                                <div className="mb-3">
                                    <label className="form-label">Role</label>
                                    <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
                                        <option value="ROLE_USER">User</option>
                                        <option value="ROLE_MANAGER">Manager</option>
                                        <option value="ROLE_ADMIN">Admin</option>
                                    </select>
                                </div>
                                {/* ADD CONDITIONAL RENDERING HERE */}
                                    {role === 'ROLE_USER' && (
                                        <div className="mb-3">
                                            <label className="form-label">Assign Manager</label>
                                            <select className="form-select" value={managerId} onChange={(e) => setManagerId(e.target.value)}>
                                                <option value="">No Manager</option>
                                                {managers.map(m => (
                                                    <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>
                                                ))}
                                            </select>
                                        </div>
                                    )}
                            </div>
                        </form>
                    </div>
                    <div className="modal-footer">
                        <button 
                            type="button" 
                            className="btn btn-primary w-100" 
                            onClick={handleSave}
                            data-bs-dismiss="modal" // Bootstrap handles the cleanup perfectly now
                        >
                            Register User
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddUserComponent;