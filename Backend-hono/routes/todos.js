
import { Hono } from 'hono';
import Todo  from '../models/todos.js';

const router = new Hono();

// Fetching todos
router.get('/', async (c) => {
    const userEmail = c.req.query('email');

    try {
        const todos = await Todo.find({ email: userEmail });
        return c.json(todos);
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Failed to fetch todos' }, 500);
    }
});

// Adding new todo
router.post('/', async (c) => {
    const { todoTitle, todoCompleted, pinTodo, email } =
        await c.req.json();

    try {
        await Todo.create({
            todoTitle,
            todoCompleted,
            pinTodo,
            email
        });

        return c.json('Successfully added');
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Failed to add todo' }, 500);
    }
});

// Updating todo
router.put('/:id', async (c) => {
    const todoId = c.req.param('id');

    try {
        const updated = await Todo.findByIdAndUpdate(
            todoId,
            await c.req.json(),
            { new: true }
        );

        if (!updated) {
            return c.json({ error: 'Todo not found' }, 404);
        }

        return c.json(updated);
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Update failed' }, 500);
    }
});

// Deleting single todo
router.delete('/:id', async (c) => {
    const todoId = c.req.param('id');

    try {
        const deleted = await Todo.findByIdAndDelete(todoId);

        if (!deleted) {
            return c.json({ error: 'Todo not found' }, 404);
        }

        return c.json({
            message: 'Todo deleted',
            deleted
        });
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Delete failed' }, 500);
    }
});

// Deleting all todos
router.delete('/', async (c) => {
    const userEmail = c.req.query('email');

    try {
        await Todo.deleteMany({ email: userEmail });

        return c.json({
            message: 'All todos deleted for user: ' + userEmail
        });
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Server error' }, 500);
    }
});

export default router;
