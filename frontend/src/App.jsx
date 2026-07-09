import { useEffect, useState } from 'react';
import { createTask, deleteTask, getTasks, toggleTask, updateTask } from './services/tasksApi';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  useEffect(() => {
    loadTasks()
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // same form for create and edit check editingTask to decide which API call
  async function handleSubmit(taskData) {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData);
        setEditingTask(null);
      } else {
        await createTask(taskData);
      }
      await loadTasks();
      setError(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function handleToggle(id) {
    try {
      await toggleTask(id);
      await loadTasks();
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      if (editingTask?.id === id) {
        setEditingTask(null);
      }
      await loadTasks();
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <main className="app">
      <h1>Tasks</h1>

      {loading && <p className="status">Loading tasks...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && (
        <>
          <TaskForm
            onSubmit={handleSubmit}
            taskToEdit={editingTask}
            onCancel={() => setEditingTask(null)}
          />
          <TaskFilter filter={filter} onChange={setFilter} />
          <TaskList
            tasks={filteredTasks}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={setEditingTask}
          />
        </>
      )}
    </main>
  );
}

export default App;
