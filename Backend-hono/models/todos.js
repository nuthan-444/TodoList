import mongoose from "mongoose";

const todosSchema = mongoose.Schema({
    todoTitle: {
        type: String,
        required: true,
    },
    todoCompleted: {
        type: Boolean,
        default: false
    },
    pinTodo: {
        type: Boolean,
        default: false
    },
    email: {                  
        type: String,
        required: true
    }
}, { timestamps: true });


const Todo = mongoose.models.Todo || 
    mongoose.model("Todo", todosSchema)

export default Todo;
