import React, { useState } from 'react';
import { saveTodo } from '../services/TodoService';
import { toast } from 'react-toastify';

const AddTodoComponent = ({ onRefresh, selectedUserId, subordinates }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const getTargetName = () => {
        if (!selectedUserId) return "Myself";
        const user = subordinates?.find(u => u.id.toString() === selectedUserId.toString());
        return user ? (user.username || `${user.firstName} ${user.lastName}`) : "Myself";
    };

    const handleSaveTodo = (e) => {
        e.preventDefault();
        if(!title.trim()) return;

        const todo = { 
            title, 
            description, 
            completed: false, 
            userId: selectedUserId || null
        };

        saveTodo(todo).then(() => {
            setTitle('');
            setDescription('');
            // Manual cleanup backdrop
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
            document.body.classList.remove('modal-open');
            toast.success("Todo added successfully!");
            onRefresh(); 
        }).catch(error => console.error(error));
    };


    return (
        <div className="modal fade" id="addTodoModal" tabIndex="-1" aria-labelledby="addTodoModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Add New Task for {getTargetName()}</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div className="modal-body">
                        <form>
                            <div className="mb-3">
                                <label className="form-label">Title</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={title} 
                                    onChange={(e) => setTitle(e.target.value)} 
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea 
                                    className="form-control" 
                                    value={description} 
                                    onChange={(e) => setDescription(e.target.value)}
                                ></textarea>
                            </div>
                                <button 
                                    type="submit" 
                                    className="btn btn-success" 
                                    onClick={handleSaveTodo}
                                    data-bs-dismiss={(title.trim()) ? "modal" : ""} 
                                >
                                    Save Todo
                                </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddTodoComponent;