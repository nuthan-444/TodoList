
import { Hono } from 'hono';

const router = new Hono();

router.post('/', async (c) => {
    const { email, password } = await c.req.json();

    if (!email || !password) {
        return c.json({
            status: false,
            message: 'All fields are must filled'
        }, 400);
    }

    try {
        const id = c.env.MONGODB_CONNECTION.idFromName('mongodb');
        const stub = c.env.MONGODB_CONNECTION.get(id);

        const result = await stub.login(email, password);

        const { code, ...response } = result;

        return c.json(response, code);

    } catch (error) {
        console.error('Login error:', error);

        return c.json({
            status: false,
            message: 'Server error'
        }, 500);
    }
});

export default router;
