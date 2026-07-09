# Helfy Task

Task manager - React frontend + Express backend.
Tasks are kept in memory so if you restart the backend they disappear.

## Setup

Need Node.js installed.

```bash
cd backend
npm install

cd ../frontend
npm install
```

## How to run

Two terminals:

```bash
# backend - port 4000
cd backend
npm run dev
```

```bash
# frontend - port 3000
cd frontend
npm run dev
```

Then open http://localhost:3000

## API

base url: `http://localhost:4000`

task looks like this:
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk and eggs",
  "completed": false,
  "createdAt": "2026-07-09T08:00:00.000Z",
  "priority": "medium"
}
```

priority = low | medium | high

### GET /api/tasks
returns all tasks

### POST /api/tasks
create a task

body:
```json
{
  "title": "My task",
  "description": "Optional",
  "priority": "medium"
}
```
201 on success, 400 if title is missing / bad input

### PUT /api/tasks/:id
update a task (fields are optional)

```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true,
  "priority": "high"
}
```
200 / 400 / 404

### PATCH /api/tasks/:id/toggle
flips completed
200 / 404

### DELETE /api/tasks/:id
204 if deleted, 404 if not found

### GET /api/health
just `{ "status": "ok" }`

## assumptions / design decisions

- in memory store for simplicity. with a real db the backend would be more stateless and easier to scale
- no auth - out of scope for this task. would add JWT later
- filter is on the frontend which is fine for small lists. for bigger data id do something like `?status=completed` on the api
- carousel loads all tasks right now. if there were a lot of them id paginate and only keep a few slides in memory

## time spent

backend ~100 min  
frontend ~120 min  
styling + readme ~20 min
