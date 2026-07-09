const express = require('express');
const tasksApi = require('../src/tasksApi');

const router = express.Router();

const VALID_PRIORITIES = ['low', 'medium', 'high'];

router.get('/', (req, res) => {
  res.status(200).json(tasksApi.getAll());
});

router.post('/', (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || typeof title   !== 'string' || !title.trim()) {
    return res.status(400).json({ error : 'Title is required and must be a non-empty string' });
  }

  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({ error : 'Description must be a string' });
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error : 'Priority must be low, medium, or high' });
  }

  const task = tasksApi.create({
    title: title.trim(),
    description: description ?? '',
    priority,
  });

  res.status(201).json(task);
});

function parseId(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: 'Invalid task id' });
    return null;
  }
  return id;
}

router.put('/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;

  const { title, description, completed, priority } = req.body;

  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    return res.status(400).json({ error: 'Title must be a non-empty string' });
  }

  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({ error : 'Description must be a string' });
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Completed must be a boolean' });
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: 'Priority must be low, medium, or high' });
  }

  const task = tasksApi.update(id, {
    title: title?.trim(),
    description,
    completed,
    priority ,
  });

  if  (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(200).json(task);
});

router.patch('/:id/toggle', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;

  const task = tasksApi.toggle(id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(200).json(task);
});

router.delete('/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;

  const deleted = tasksApi.remove(id);

  if (!deleted) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(204).send();
});

module.exports = router;
