const express = require('express');
const tasksApi = require('../src/tasksApi');

const router = express.Router();

const VALID_PRIORITIES = ['low', 'medium', 'high'];

router.get('/', (req, res) => {
  res.status(200).json(tasksApi.getAll());
});

router.post('/', (req, res) => {
  const { title, description, priority } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }

  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({ error: 'Description must be a string' });
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: 'Priority must be low, medium, or high' });
  }

  const task = tasksApi.create({
    title: title.trim(),
    description: description ?? '',
    priority,
  });

  res.status(201).json(task);
});

module.exports = router;
