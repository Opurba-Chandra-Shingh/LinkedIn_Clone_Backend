import uploadOnCloudinary from "../config/cloudinary.js";
import Post from "../models/post.model.js";


export const createPost = async (req, res) => {
    const { description } = req.body;

    let image;
    if (req.file) {
        image = await uploadOnCloudinary(req.file.path);
    }

    let newPost;
    if (req.file) {
        newPost = await Post.create({
            author: req.userId,
            description,
            image
        })
    }
    else {
        newPost = await Post.create({
            author: req.userId,
            description
        })
    }

    return res.status(200).json(newPost);
}


export const getPost = async(req, res)=>{
    try {
        const post = await Post.find().populate("author","firstName lastName userName profileImage headlines").sort({createdAt:-1}) ;
        return res.status(200).json(post);
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Post getting related error"});
    }
}