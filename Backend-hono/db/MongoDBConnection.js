
import { DurableObject } from 'cloudflare:workers';
import mongoose from 'mongoose';

import User from '../models/user.js';
import Todo from '../models/todos.js';

function toPlainJson(value) {
    return value ? JSON.parse(JSON.stringify(value)) : value;
}

export class MongoDBConnection extends DurableObject {
    constructor(ctx, env) {
        super(ctx, env);
    }

    async connect() {
        if (mongoose.connection.readyState !== 1) {
            await mongoose.connect(this.env.MONGODB_URL);
        }
    }

    async login(email, password) {
        await this.connect();

        const user = await User.findOne({ email });

        if (!user) {
            return {
                status: false,
                message: 'No such account exist with this email',
                code: 404
            };
        }

        if (user.password !== password) {
            return {
                status: false,
                message: 'Wrong password',
                code: 400
            };
        }

        return {
            status: true,
            message: 'Successfully logged in',
            code: 200
        };
    }


async signup(name, email, password) {
    await this.connect();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return {
            status: false,
            message: 'Already Account exist with this email.',
            code: 400
        };
    }

    await User.create({ name, email, password });

    return {
        status: true,
        message: 'Account Created Successfully.',
        code: 201
    };
}


async getTodos(email) {
    await this.connect();
    const todos = await Todo.find({ email }).lean();
    return toPlainJson(todos);
}

async addTodo(data) {
    await this.connect();
    await Todo.create(data);
    return 'Successfully added';
}

async updateTodo(id, data) {
    await this.connect();

    const updated = await Todo.findByIdAndUpdate(
        id,
        data,
        { new: true }
    ).lean();
    return toPlainJson(updated);
}

async deleteTodo(id) {
    await this.connect();

    const deleted = await Todo.findByIdAndDelete(id).lean();
    return toPlainJson(deleted);
}

async deleteAllTodos(email) {
    await this.connect();

    await Todo.deleteMany({ email });

    return {
        message: 'All todos deleted for user: ' + email
    };
}

}
