import express, { Request, Response } from 'express';
import cors from 'cors';
import crypto from 'node:crypto';

const app = express();

app.use(cors());
app.use(express.json());

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

const todos = [];

/**
 * GET /todos
 * List all todos
 */
app.get('/todos', (_req: Request, res: Response) => {
  res.json(todos);
});

// request, response -> controller
// everything else -> service

// req -> /todos -> {}
// res => []

/**
 * GET /todos/:id
 * Get single todo
 */
app.get('/todos/:id', (req: Request, res: Response) => {
  const todo = todos.find((t) => t.id === req.params.id);

  if (!todo) {
    return res.status(404).json({
      message: 'Todo not found',
    });
  }

  res.json(todo);
});

/**
 * POST /todos
 * Create todo
 */
app.post('/todos', (req: Request, res: Response) => {
  const { title } = req.body;

  if (!title || typeof title !== 'string') {
    return res.status(400).json({
      message: 'Title is required',
    });
  }

  const todo: Todo = {
    id: crypto.randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(todo);

  res.status(201).json(todo);
});

/**
 * PUT /todos/:id
 * Update todo
 */
app.put('/todos/:id', (req: Request, res: Response) => {
  const todo = todos.find((t) => t.id === req.params.id);

  if (!todo) {
    return res.status(404).json({
      message: 'Todo not found',
    });
  }

  const { title, completed } = req.body;

  if (typeof title === 'string') {
    todo.title = title;
  }

  if (typeof completed === 'boolean') {
    todo.completed = completed;
  }

  res.json(todo);
});

/**
 * DELETE /todos/:id
 * Delete todo
 */
app.delete('/todos/:id', (req: Request, res: Response) => {
  const index = todos.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: 'Todo not found',
    });
  }

  const deleted = todos.splice(index, 1)[0];

  res.json({
    message: 'Todo deleted',
    todo: deleted,
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
