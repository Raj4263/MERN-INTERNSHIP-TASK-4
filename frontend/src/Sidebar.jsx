import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Plus, Inbox, CalendarDays, CalendarRange, CheckCircle, Settings } from 'lucide-react';
import { FaSignOutAlt } from 'react-icons/fa'; 
import axios from 'axios';
import styles from './Sidebar.module.css';
import TaskModal from './Add-Task/TaskModal';

const Sidebar = () => {
  const navigate = useNavigate(); // Hook for redirection
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "", deadline: "" });

  // Fetch the user's name from localStorage if available
  const userName = localStorage.getItem('userName') || "Raj Kharadi";

  const handleSidebarSubmit = async (e) => {
    e.preventDefault();
    try {
      // Step 1: Retrieve the token to authorize the request
      const token = localStorage.getItem('token');
      
      // Step 2: Send the POST request with Authorization headers
      const response = await axios.post('http://localhost:5000/api/tasks', newTask, {
        headers: {
          Authorization: `Bearer ${token}` 
        }
      });

      if (response.status === 201 || response.status === 200) {
        setNewTask({ title: "", description: "", deadline: "" });
        setShowForm(false);
        // Step 3: Refresh the UI to show the new task
        window.location.reload(); 
      }
    } catch (err) {
      console.error("Error saving task:", err);
      alert("Failed to save task. Please ensure you are logged in.");
    }
  };

  // --- LOGOUT LOGIC ---
  const handleLogout = () => {
    localStorage.removeItem('token'); // Clear auth token
    localStorage.removeItem('userName'); // Clear user info
    navigate('/login'); // Redirect to login page defined in your App.jsx
  };

  return (
    <>
      <nav className={styles.sidebar}>
        <div className={styles.profileSection}>
          <div className={styles.userImage}>{userName.charAt(0)}</div>
          <p className={styles.userName}>{userName}</p>
        </div>

        <button className={styles.addButton} onClick={() => setShowForm(true)}>
          <Plus size={20} />
          <span>Add Task</span>
        </button>

        <ul className={styles.navList}>
          <li>
            <NavLink to="/inbox" className={({ isActive }) => isActive ? styles.activeLink : styles.navItem}>
              <Inbox size={18} /> <span>Inbox</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/today" className={({ isActive }) => isActive ? styles.activeLink : styles.navItem}>
              <CalendarDays size={18} /> <span>Today</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/upcoming" className={({ isActive }) => isActive ? styles.activeLink : styles.navItem}>
              <CalendarRange size={18} /> <span>Upcoming</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/completed" className={({ isActive }) => isActive ? styles.activeLink : styles.navItem}>
              <CheckCircle size={18} /> <span>Completed</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/settings" className={({ isActive }) => isActive ? styles.activeLink : styles.navItem}>
              <Settings size={18} /> <span>Settings</span>
            </NavLink>
          </li>
        </ul>

        {/* Fixed Logout Button with logic */}
        <button className={styles.logoutBtn} onClick={handleLogout}>
          <FaSignOutAlt /> <span>Logout</span>
        </button>
      </nav>

      {/* Modal handling */}
      {showForm && (
        <TaskModal 
          onClose={() => setShowForm(false)} 
          onAddTask={handleSidebarSubmit}
          newTask={newTask}
          setNewTask={setNewTask}
        />
      )}
    </>
  );
};

export default Sidebar;