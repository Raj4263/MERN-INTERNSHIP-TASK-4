import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import AuthPage from './Authentication/AuthPage';
import Sidebar from './Sidebar';
import AddTask from './Add-Task/addTask'; 
import './App.css';

// A simple wrapper for the protected layout
const DashboardLayout = () => (
  <div className="app-layout">
    <Sidebar />
    <main className="content-area">
      <Routes>
        <Route index element={<Navigate to="inbox" replace />} />
        <Route path="inbox" element={<AddTask />} />
        <Route path="today" element={<h1>Tasks for Today</h1>} />
        <Route path="upcoming" element={<h1>Upcoming Schedule</h1>} />
        <Route path="completed" element={<h1>Finished Tasks</h1>} />
        <Route path="settings" element={<h1>User Settings</h1>} />
      </Routes>
    </main>
  </div>
);

function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />
      
      {/* All dashboard routes grouped under one ProtectedRoute */}
      <Route 
        path="/*" 
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        } 
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;