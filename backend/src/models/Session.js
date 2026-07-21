import mongoose, { mongo } from "mongoose";

const sessionSchema = new mongoose.Schema({
    problem:{
        required: true,
        type: String
    },
    difficulty:{
        type: String,
        enum: ["easy", "medium", "hard"],
        required: true
    },
    host:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    participant:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    status:{
        type: String,
        enum: ["active", "completed"],
        default: "active"
    },
    isPublic:{
        type: Boolean,
        default: true
    },
    password:{
        type: String,
        default: ""
    },
    //Stream Video call ID
    callId:{
        type: String,
        default: ""
    }
},{timestamps: true })

const Session = mongoose.model("Session", sessionSchema);
export default Session;