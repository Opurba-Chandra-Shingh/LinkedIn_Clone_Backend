import genToken from "../config/auth.config.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt"

export const signUp = async(req, res)=>{
    try {
        
        let {firstName, lastName, userName, email, password }= req.body;

        const isExistEmail = await User.findOne({email});
        if(isExistEmail){
            return res.status(400).json({message: "This email is already exist!"});
        };

        const isExistUsername = await User.findOne({userName});
        if(isExistUsername){
            return res.status(400).json({message: "UserName is already exist!"});
        };

        const hassedPass = await bcrypt.hash(password, 10);
        
        const user = await User.create({
            firstName,
            lastName,
            userName,
            email,
            password: hassedPass
        });

        
        const token = await genToken(user._id);
        console.log("Token", token);
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENVIRONMENT === 'production',
            maxAge: 7*24*60*60*1000,
            sameSite: 'strict'
        })

        res.status(200).json({message: "User is created", user});

    } catch (error) {
        res.status(500).json({message: "Signup failed"});
    }
}


export const login = async(req, res)=>{
    try {
        let {email, password }= req.body;

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "This email is already exist!"});
        };


        const isMatched = await bcrypt.compare(password, user.password);
        if(!isMatched){
            return res.status(400).json({message: "incoorect password!"});
        }

        
        const token = await genToken(user._id);
        console.log("Token", token);
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENVIRONMENT === 'production',
            maxAge: 7*24*60*60*1000,
            sameSite: 'strict'
        })

        res.status(200).json({message: "Login succesful", user});
    } catch (error) {
        res.status(500).json({message: "login failed"});
    }
}

export const logout= async(req, res)=>{
    try {
        await res.cookie("token");
        res.status(200).json({message: "Logout succesful"});
    } catch (error) {
        res.status(500).json({message: "logout failed"});
    }
}