
import { Hono } from 'hono';

const router = new Hono();

function getDatabase(c) {
    const id = c.env.MONGODB_CONNECTION.idFromName('mongodb');
    return c.env.MONGODB_CONNECTION.get(id);
}

// Fetch todos
router.get('/', async (c) => {
    const email = c.req.query('email');

    try {
        const db = getDatabase(c);
        const todos = await db.getTodos(email);

        return c.json(todos);
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Failed to fetch todos' }, 500);
    }
});

// Add todo
router.post('/', async (c) => {
    try {
        const data = await c.req.json();

        const db = getDatabase(c);
        const result = await db.addTodo(data);

        return c.json(result);
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Failed to add todo' }, 500);
    }
});

// Update todo
router.put('/:id', async (c) => {
    try {
        const id = c.req.param('id');
        const data = await c.req.json();

        const db = getDatabase(c);
        const updated = await db.updateTodo(id, data);

        if (!updated) {
            return c.json({ error: 'Todo not found' }, 404);
        }

        return c.json(updated);
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Update failed' }, 500);
    }
});

// Delete single todo
router.delete('/:id', async (c) => {
    try {
        const id = c.req.param('id');

        const db = getDatabase(c);
        const deleted = await db.deleteTodo(id);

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

// Delete all todos
router.delete('/', async (c) => {
    try {
        const email = c.req.query('email');

        const db = getDatabase(c);
        const result = await db.deleteAllTodos(email);

        return c.json(result);
    } catch (error) {
        console.error(error);
        return c.json({ error: 'Server error' }, 500);
    }
});

export default router;
