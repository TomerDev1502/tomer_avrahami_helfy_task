import '../styles/TaskItem.css';

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  function handleDelete() {
    const confirmed = window.confirm('Delete this task?');
    if (confirmed) {
      onDelete(task.id);
    }
  }

  return (
    <article className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item__header">
        <h2 className="task-item__title">{task.title}</h2>
        <span className={`task-item__priority task-item__priority--${task.priority}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="task-item__description">{task.description}</p>
      )}

      <p className="task-item__meta">
        {task.completed ? 'Completed' : 'Pending'}
      </p>

      <div className="task-item__actions">
        <button type="button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" onClick={() => onToggle(task.id)}>
          {task.completed ? 'Mark Pending' : 'Mark Done'}
        </button>
        <button type="button" className="task-item__delete" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
