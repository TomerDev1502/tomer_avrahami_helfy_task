import { useEffect, useState } from 'react';
import TaskItem from './TaskItem';
import '../styles/TaskList.css';

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  const [index, setIndex] = useState(0);
  const [noTransition, setNoTransition] = useState(false);

  // clone first task at the end so next from last can slide forward
  const slides = [...tasks, tasks[0]];

  useEffect(() => {
    setIndex(0);
    setNoTransition(false);
  }, [tasks]);

  if (tasks.length === 0) {
    return <p className="task-list__empty">No tasks found</p>;
  }

  function goNext() {
    if (index === tasks.length - 1) {
      setIndex(tasks.length);

      setTimeout(() => {
        // jump back to first slide without animation so the loop feels endless
        setNoTransition(true);
        setIndex(0);
        setTimeout(() => setNoTransition(false), 50);
      }, 300);
    } else {
      setIndex((prev) => prev + 1);
    }
  }

  function goPrev() {
    if (index === 0) {
      // same trick but backwards: teleport to clone, then animate to last task
      setNoTransition(true);
      setIndex(tasks.length);

      setTimeout(() => {
        setNoTransition(false);
        setIndex(tasks.length - 1);
      }, 50);
    } else {
      setIndex((prev) => prev - 1);
    }
  }

  return (
    <div className="task-list">
      <button type="button" className="task-list__btn" onClick={goPrev}>
        Prev
      </button>

      <div className="task-list__viewport">
        <div
          className={`task-list__track ${noTransition ? 'task-list__track--no-transition' : ''}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((task, i) => (
            <div className="task-list__slide" key={`${task.id}-${i}`}>
              <TaskItem
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            </div>
          ))}
        </div>
      </div>

      <button type="button" className="task-list__btn" onClick={goNext}>
        Next
      </button>
    </div>
  );
}

export default TaskList;
