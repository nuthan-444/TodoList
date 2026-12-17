
import { DurableObject } from 'cloudflare:workers';
import mongoose from 'mongoose';

import User from '../models/user.js';
import Todo from '../models/todos.js';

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

    async getTodos(email) {
        await this.connect();
        return await Todo.find({ email });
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

}
