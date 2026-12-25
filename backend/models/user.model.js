import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required:true
    },
    email:{
         type: String,
        required:true,
        unique:true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"]
    },
    password:{
        type: String,
        required: true,
        minlength:[8, "Password must be at least 8 characters long"]
    },
    mobile:{
         type: String,
        required:true
    },
    role:{
        type: String,
        enum:['user', 'owner', 'deliveryBoy'],
        required: true
    }
}, {timestamps:true})

const User = mongoose.model("User", userSchema);
export default User;
