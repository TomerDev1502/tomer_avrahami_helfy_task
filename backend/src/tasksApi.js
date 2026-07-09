let nextId = 1;

const tasks = [];

function getAll() {
  return tasks;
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

module.exports = {
  getAll,
  create,
};
