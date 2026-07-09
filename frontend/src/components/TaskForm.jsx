import { useEffect, useState } from 'react';
import '../styles/TaskForm.css';

function TaskForm({ onSubmit, taskToEdit, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');

  const isEditing = taskToEdit !== null;

  // fill the form when user clicks Edit, clear it when they cancel
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
      setPriority(taskToEdit.priority);
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
    setError('');
  }, [taskToEdit]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    setError('');

    try {
      await onSubmit({
        title: title.trim(),
        description,
        priority,
      });

      if (!isEditing) {
        setTitle('');
        setDescription('');
        setPriority('medium');
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? 'Edit Task' : 'Add Task'}</h2>

      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <label>
        Priority
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>

      {error && <p className="task-form__error">{error}</p>}

      <div className="task-form__buttons">
        <button type="submit">{isEditing ? 'Save' : 'Add Task'}</button>
        {isEditing && (
          <button type="button" className="task-form__cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
