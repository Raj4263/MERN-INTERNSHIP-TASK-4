import React, { useState, useEffect } from "react";
import axios from 'axios';
import styles from './addTask.module.css'; 
import { Plus, Pencil, Trash2 } from "lucide-react";
import TaskModal from "./TaskModal"; 

function AddTask() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false); 
  const [currentTaskId, setCurrentTaskId] = useState(null); 
  const [newTask, setNewTask] = useState({ title: "", description: "", deadline: "" });

  const API_URL = 'http://localhost:5000/api/tasks';

  // Helper to get authorization headers dynamically
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      // Added authorization headers to the GET request
      const response = await axios.get(API_URL, getAuthHeaders());
      setTasks(response.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      if (err.response?.status === 401) {
        alert("Session expired. Please login again.");
      }
    }
  };

  const handleEditClick = (task) => {
    setIsEditing(true);
    setCurrentTaskId(task._id);
    // Format date to YYYY-MM-DD for standard HTML date inputs
    const formattedDate = task.deadline ? new Date(task.deadline).toISOString().split('T')[0] : "";
    setNewTask({ 
      title: task.title, 
      description: task.description, 
      deadline: formattedDate 
    });
    setShowForm(true);
  };

  const handleCloseModal = () => {
    setShowForm(false);
    setIsEditing(false);
    setCurrentTaskId(null);
    setNewTask({ title: "", description: "", deadline: "" });
  };

  const handleSaveTask = async (e) => {
    if (e) e.preventDefault(); 
    
    try {
      if (isEditing && currentTaskId) {
        // PUT request with Auth headers
        await axios.put(`${API_URL}/${currentTaskId}`, newTask, getAuthHeaders());
      } else {
        // POST request with Auth headers
        await axios.post(API_URL, newTask, getAuthHeaders());
      }
      
      fetchTasks(); 
      handleCloseModal(); 
    } catch (err) {
      console.error("Error saving task:", err);
      alert("Failed to save task. Please ensure you are logged in.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        // DELETE request with Auth headers
        await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
        fetchTasks();
      } catch (err) {
        console.error("Error deleting:", err);
        alert("Could not delete task.");
      }
    }
  };

  return (
    <div className={styles.tasksContainer}>
      <h2 className={styles.tasksTitle}>My Tasks</h2>
      
      <div className={styles.tasksList}>
        {tasks.length > 0 ? (
          tasks.map(task => (
            <div key={task._id} className={styles.taskCard}>
              <div className={styles.taskHeader}>
                <h3>{task.title}</h3>
                <div className={styles.taskActions}>
                  <button onClick={() => handleEditClick(task)} className={styles.editBtn}>
                    <Pencil size={18}/>
                  </button>
                  <button onClick={() => handleDelete(task._id)} className={styles.deleteBtn}>
                    <Trash2 size={18}/>
                  </button>
                </div>
              </div>
              <p>{task.description}</p>
              <small>Deadline: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "No deadline"}</small>
            </div>
          ))
        ) : (
          <p>No tasks found. Click the + button to add one!</p>
        )}
      </div>

      

      {showForm && (
        <TaskModal 
          onClose={handleCloseModal} 
          onAddTask={handleSaveTask} 
          newTask={newTask}
          setNewTask={setNewTask}
          isEditing={isEditing}
        />
      )}
    </div>
  );
}

export default AddTask;