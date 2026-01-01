import React, { useState, useEffect } from 'react';
import { getUserById, updateUser } from '../services/UserService';
import { Modal } from 'bootstrap';
import { getAllManagers } from '../services/AuthService';
import { toast } from 'react-toastify';

const UpdateUserComponent = ({ userId, onRefresh }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('');
    const [managerId, setManagerId] = useState('');
    const [managers, setManagers] = useState([]);

    useEffect(() => {
        getAllManagers().then(res => setManagers(res.data))
            .catch(err => console.error(err));

        if (userId) {
            getUserById(userId).then(res => {
                const u = res.data;
                setFirstName(u.firstName || '');
                setLastName(u.lastName || '');
                setUsername(u.username || '');
                setEmail(u.email || '');
                setPassword('');
                setRole(u.role || 'ROLE_USER');
                setManagerId(u.managerId || '');
            }).catch(err => console.error(err));
        }
    }, [userId]);

    // Clear password field on open/close of the modal regardless if something was saved or not
    useEffect(() => {
        const modalElement = document.getElementById('updateUserModal');
        
        const handleModalHidden = () => {
            // Clear all state variables
            setFirstName('');
            setLastName('');
            setUsername('');
            setEmail('');
            setPassword('');
            setRole('ROLE_USER');
            setManagerId('');
        };

        modalElement.addEventListener('hidden.bs.modal', handleModalHidden);

        return () => {
            modalElement.removeEventListener('hidden.bs.modal', handleModalHidden);
        };
    }, []);

    //Save the udpate
    const handleSave = () => {
        const updatedUser = { firstName, lastName, username, email, password, role, managerId };

        updateUser(userId, updatedUser).then(() => {
            toast.success("User updated successfully");
            const modalElement = document.getElementById('updateUserModal');
            const modalInstance = Modal.getInstance(modalElement)
            if (modalInstance) modalInstance.hide();
            setPassword('');
            onRefresh();
        }).catch(err => {
            console.error(err);
            toast.error("Failed to update user");
        });
    };

return (
        <div className="modal fade" id="updateUserModal" tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header bg-info text-white"><h5>Update User</h5><button type="button" className="btn-close" data-bs-dismiss="modal"></button></div>
                    <div className="modal-body">
                        <div className="row mb-2">
                            <div className="col"><label>First Name</label><input className="form-control" value={firstName} onChange={e => setFirstName(e.target.value)} /></div>
                            <div className="col"><label>Last Name</label><input className="form-control" value={lastName} onChange={e => setLastName(e.target.value)} /></div>
                        </div>
                        <div className="mb-2"><label>Username</label><input className="form-control" value={username} onChange={e => setUsername(e.target.value)} /></div>
                        <div className="mb-2"><label>Email</label><input className="form-control" value={email} onChange={e => setEmail(e.target.value)} /></div>
                        <div className="mb-3">
                            <label className="form-label">New Password</label>
                            <input 
                                type="password" 
                                className="form-control" 
                                placeholder="Leave blank to keep current password"
                                value={password} 
                                onChange={e => setPassword(e.target.value)} 
                            />
                            <div className="form-text text-muted" style={{ fontSize: '0.8rem' }}>
                                Only fill this out if you want to reset the user's password.
                            </div>
                        </div>
                        <div className="mb-2">
                            <label>Role</label>
                            <select className="form-select" value={role} onChange={e => setRole(e.target.value)}>
                                <option value="ROLE_USER">User</option>
                                <option value="ROLE_MANAGER">Manager</option>
                                <option value="ROLE_ADMIN">Admin</option>
                            </select>
                        </div>
                        {(role === 'ROLE_USER' || role === 'ROLE_MANAGER') && (
                            <div className="mb-2">
                                <label>Manager</label>
                                <select className="form-select" value={managerId} onChange={e => setManagerId(e.target.value)}>
                                    <option value="">No Manager</option>
                                    {managers.map(m => <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
                                </select>
                            </div>
                        )}
                    </div>
                    <div className="modal-footer">
                        <button className="btn btn-success w-100" onClick={handleSave} data-bs-dismiss="modal">Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdateUserComponent;