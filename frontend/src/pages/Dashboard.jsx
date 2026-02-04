import { useEffect, useState } from 'react';
import API from '../services/api';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  
  const [alert, setAlert] = useState({ message: '', type: '' });
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      const { data } = await API.get('/tasks');
      setTasks(data);
    } catch (err) {
      setAlert({ message: 'Failed to load tasks from server.', type: 'error' });
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    localStorage.clear(); // Clears token and role
    window.location.href = '/login';
  };


  const addTask = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ message: '', type: '' });

    try {
      await API.post('/tasks', { title: newTitle });
      setAlert({ message: 'Task added successfully!', type: 'success' });
      setNewTitle('');
      fetchTasks();
    } catch (err) {
      setAlert({ message: 'Failed to add task.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'pending' ? 'completed' : 'pending';
    try {
      await API.put(`/tasks/${id}`, { status: nextStatus });
      setAlert({ message: `Task marked as ${nextStatus}!`, type: 'success' });
      fetchTasks();
    } catch (err) {
      setAlert({ message: 'Could not update task status.', type: 'error' });
    }
  };

  const deleteTask = async (id) => {
    const userRole = localStorage.getItem('role');

    if (userRole !== 'admin') {
      setAlert({ message: 'Permission Denied: Admins only.', type: 'error' });
      return;
    }

    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await API.delete(`/tasks/${id}`);
        setAlert({ message: 'Task deleted successfully!', type: 'success' });
        fetchTasks();
      } catch (err) {
        setAlert({ message: 'Error deleting task.', type: 'error' });
      }
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Task Manager</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      {alert.message && (
        <div className={`alert-box ${alert.type}`} style={{ maxWidth: '1000px', margin: '0 auto 20px' }}>
          {alert.type === 'success' ? '✅ ' : '❌ '}
          {alert.message}
        </div>
      )}

      <div className="task-form-card">
        <form onSubmit={addTask} style={{ display: 'flex', gap: '15px' }}>
          <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
            <input 
              value={newTitle} 
              placeholder="What is your next goal?" 
              onChange={(e) => setNewTitle(e.target.value)} 
              required 
            />
          </div>
          <button 
            type="submit" 
            className="auth-btn" 
            disabled={loading}
            style={{ width: '140px', marginTop: 0 }}
          >
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </form>
      </div>

      <div className="task-grid">
        {tasks.map((task) => (
          <div key={task._id} className={`task-card ${task.status === 'completed' ? 'completed' : ''}`}>
            <div>
              <h3 style={{ textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>
                {task.title}
              </h3>
              <p>{task.status === 'completed' ? '✅ Task Finished' : '🕒 Work in progress'}</p>
            </div>
            
            <div className="task-actions">
              <button onClick={() => toggleStatus(task._id, task.status)} className="action-btn btn-update">
                {task.status === 'pending' ? 'Mark Done' : 'Reopen'}
              </button>
              
              {localStorage.getItem('role') === 'admin' && (
                <button onClick={() => deleteTask(task._id)} className="action-btn btn-delete">
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {tasks.length === 0 && (
        <p style={{ textAlign: 'center', color: '#9ca3af', marginTop: '40px' }}>
          No tasks yet. Start by adding one above!
        </p>
      )}
    </div>
  );
};

export default Dashboard;