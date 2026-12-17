import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { MongoDBConnection } from './db/MongoDBConnection.js';
import signup from './routes/signup.js';
import login from './routes/login.js';
import todos from './routes/todos.js';

const app = new Hono();

app.use('*', cors());

app.get('/', (c) => {
    return c.text('hello');
});

app.get("api/health",(c) => {
    return c.text("server is running...")
})

app.route('/api/signup', signup);
app.route('/api/login', login);
app.route('/api/todos', todos);


export { MongoDBConnection };
export default app;