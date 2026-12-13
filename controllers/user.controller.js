import { json } from "express";
import uploadOnCloudinary from "../config/cloudinary.js";
import User from "../models/user.model.js";

export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId;
        console.log("Id from getCurrentUser:", userId);

        const currentUser = await User.findById(userId).select('-password');
        if (!currentUser) {
            return res.status(400).json({ message: "Current user not found" });
        }

        res.status(200).json({ message: "Current user found", currentUser });

    } catch (error) {
        return res.status(500).json({ message: "getCurrentUser server error : ", error });

    }
}


export const updateProfile = async (req, res) => {
    console.log("========== FILE UPLOAD DEBUG ==========");
    console.log("Profile Image:", req.files?.profileImage);
    console.log("Cover Image:", req.files?.coverImage);
    console.log("=======================================");
    try {
        const { firstName, lastName, userName, email, headlines, location, gender } = req.body;

        const skills = req.body.skills ? JSON.parse(req.body.skills) : [];
        const education = req.body.education ? JSON.parse(req.body.education) : [];
        const experience = req.body.experience ? JSON.parse(req.body.experience) : [];

        let profileImage;
        let coverImage;
        if (req.files.profileImage) {
            profileImage = await uploadOnCloudinary(req.files.profileImage[0].path);
        }
        if (req.files.coverImage) {
            coverImage = await uploadOnCloudinary(req.files.coverImage[0].path);
        }

        const user = await User.findByIdAndUpdate(req.userId, {
            firstName, lastName, userName, email, headlines, skills, education, location, gender, experience, profileImage, coverImage
        }, { new: true }).select("-password");
        return res.status(200).json(user);



    } catch (error) {
        console.log("Update profile error", error);
        return res.status(500).json({ message: "Update profile error" })
    }
}

export const getUserById =  async(req, res)=>{
    const {id} = req.params;

    try {
        const user = await User.findById(id).select("-password");
        return res.status(200).json(user)
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Error while getting user by id"});        
    }
}