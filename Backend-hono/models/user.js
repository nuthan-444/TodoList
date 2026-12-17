import mongoose from "mongoose";

const signupSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    password:{
        type:String,
        required:true
    }
},
{ timestamps: true }
);

const User = mongoose.models.User || 
    mongoose.model("User", signupSchema)

export default User;