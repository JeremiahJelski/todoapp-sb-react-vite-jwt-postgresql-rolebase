import React, { useState, useEffect } from 'react';
import { getTodo, updateTodo, } from '../services/TodoService';
import { Modal } from 'bootstrap';

const UpdateTodoComponent = ({ todoId, onRefresh }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [completed, setCompleted] = useState(false);
    const [userId, setUserId] = useState('');
    const [ownerName, setOwnerName] = useState('');

    useEffect(() => {
        if (todoId) {
            getTodo(todoId).then((res) => {
                setTitle(res.data.title);
                setDescription(res.data.description);
                setCompleted(res.data.completed);
                setUserId(res.data.userId || '');
                setOwnerName(res.data.username || 'your');
            });
        }
    }, [todoId]);

    const handleUpdate = (e) => {
        e.preventDefault();
        updateTodo(todoId, { title, description, completed, userId }).then(() => {
            const modalElement = document.getElementById('updateTodoModal');
            const modal = Modal.getInstance(modalElement);
            if (modal) modal.hide();
            // Manual cleanup to prevent grey screen freeze
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
            document.body.style.paddingRight = '';
            onRefresh(); 
        });
    };

    return (
        <div className="modal fade" id="updateTodoModal" tabIndex="-1">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            Updating {ownerName === 'your' ? 'your' : `${ownerName}'s`} todo
                        </h5>
                    </div>
                    <div className="modal-body">
                        <input className="form-control mb-2" value={title} onChange={e => setTitle(e.target.value)} />
                        <input className="form-control mb-2" value={description} onChange={e => setDescription(e.target.value)} />
                        <button className="btn btn-primary" onClick={handleUpdate}>Update</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdateTodoComponent;