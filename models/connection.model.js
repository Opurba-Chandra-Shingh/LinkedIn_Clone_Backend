import mongoose from "mongoose";



const connectionSchema = new mongoose.Schema({

    sender:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    receiver:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    status:{
        type: String,
        default: "pending"
    }


},{timestamps:true})

const Connection = mongoose.model("connection", connectionSchema);
export default Connection;