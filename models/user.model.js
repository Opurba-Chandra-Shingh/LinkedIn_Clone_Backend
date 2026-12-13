import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    firstName:{
        type: String,
        required: true
    },
    lastName:{
        type: String,
        required: true
    },
    userName:{
        type: String,
        required: true,
        unique: true
    },
    email:{
        type: String,
        required: true,
        unique:true
    },
    password:{
        type: String,
        required: true
    },
    profileImage:{
        type: String,
        default: ""
    },
    coverImage:{
        type: String,
        default: ""
    },
    headlines:{
        type: String,
        default: "Headlines"
    },
    skills:[
        {type: String}
    ],
    education: [
        {
            college: {
                type: String
            },
            degree: {
                type: String
            },
            fieldOfStudy: {
                type: String
            }
        }
    ],
    location: {
        type: String,
        default: "Location"
    },
    gender: {
        type: String,
        enum: ["male", "female", "others"]
    },
    experience:[
        {
            title: {
                type:String
            },
            company:{
                type: String
            },
            description: {
                type: String
            }
        }
    ],
    connection: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user"
        }
    ]

    
},{timestamps:true});

const User = mongoose.model("user", userSchema);
export default User;