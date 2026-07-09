let nextId = 1;

const tasks = [];

function getAll() {
  return tasks;
}

function getById(id) {
  return tasks.find((task) => task.id === id);
}

function create({ title, description = '', priority = 'medium' }) {
  const task = {
    id: nextId++,
    title,
    description,
    completed: false,
    createdAt: new Date().toISOString(),
    priority,
  };

  tasks.push(task);
  return task;
}

function update(id, { title, description, completed, priority }) {
  const task = getById(id);
  if (!task) return null;

  // only update fields that were sent in the request
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = completed;
  if (priority !== undefined) task.priority = priority;

  return task;
}

function toggle(id) {
  const task = getById(id);
  if (!task) return null;

  task.completed = !task.completed;
  return task;
}

function remove(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  toggle,
  remove,
};
