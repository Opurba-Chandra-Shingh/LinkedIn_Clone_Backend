import express from "express";
import { isAuth } from "../middlewares/isAuth.js";
import { getCurrentUser, getUserById, updateProfile } from "../controllers/user.controller.js";
import upload from "../middlewares/multer.js";

const userRoute = express.Router();

userRoute.get('/currentuser',isAuth,getCurrentUser);
userRoute.put('/updateprofile',isAuth,upload.fields([
    {name:"profileImage", maxCount:1},
    {name:"coverImage", maxCount:1}
]),updateProfile)
userRoute.get('/getuser/:id',isAuth, getUserById);
export default userRoute;