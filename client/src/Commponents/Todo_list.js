import React, { useState, useEffect } from 'react';
import './Todo_list.css';

function TodoList() {
    const [tasks, setTasks] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({ title: "", description: "" });

    // Fetch tasks
    const fetchTasks = async () => {
        const res = await fetch("http://localhost:3010/api/todolist");
        const data = await res.json();
        setTasks(data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Delete task
    const handleDelete = async (id) => {
        const res = await fetch(`http://localhost:3010/api/todo_remove/${id}`, { method: "DELETE" });
        const result = await res.json();
        alert(result.message);
        fetchTasks();
    };

    // Start editing
    const handleEdit = (task) => {
        setEditingId(task.id);
        setFormData({ title: task.title, description: task.description });
    };

    // Save edited task
    const handleUpdate = async (id) => {
        await fetch(`http://localhost:3010/api/todo_update/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });
        setEditingId(null);
        fetchTasks();
    };

    // Mark as complete
    const markComplete = async (id) => {
        await fetch(`http://localhost:3010/api/todo_complete/${id}`, { method: "PUT" });
        fetchTasks();
    };

    // Handle form input
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="container1 mt-4">
            <h4 className="text-center mb-4">To-Do List</h4>
            <table className="table table-bordered table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Delete</th>
                        <th>Update</th>
                        <th>Complete</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map(task => (
                        <tr key={task.id} className={task.status === 1 ? "table-success" : "table-warning"}>
                            <td>
                                {editingId === task.id ? (
                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        className="form-control"
                                    />
                                ) : task.title}
                            </td>
                            <td>
                                {editingId === task.id ? (
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        className="form-control"
                                    />
                                ) : task.description}
                            </td>
                            <td>{task.start_date}</td>
                            <td>{task.end_date}</td>
                            <td>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task.id)}>Delete</button>
                            </td>
                            <td>
                                {editingId === task.id ? (
                                    <>
                                        <button className="btn btn-success btn-sm me-2" onClick={() => handleUpdate(task.id)}>Save</button>
                                        <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                                    </>
                                ) : (
                                    <button className="btn btn-warning btn-sm" onClick={() => handleEdit(task)}>Edit</button>
                                )}
                            </td>
                            <td>
                                <button
                                    className={`btn btn-sm ${task.status === 1 ? "btn-secondary" : "btn-primary"}`}
                                    onClick={() => markComplete(task.id)}
                                >
                                    {task.status === 1 ? "Completed" : "Complete"}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TodoList;
