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
        const post = await Post.find().populate("author","firstName lastName userName profileImage headlines").populate("comment.user", "firstName lastName profileImage headlines").sort({createdAt:-1}) ;
        return res.status(200).json(post);
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Post getting related error"});
    }
}

export const getLikes = async(req, res)=>{
    try {
        const postId = req.params.id;
        console.log(postId);

        const userId = req.userId;

        const post = await Post.findById(postId);
        if(post.like.includes(userId)){
            post.like = post.like.filter((id)=>id!=userId);
        }else{
            post.like.push(userId);
        }
        await post.save();
        return res.status(200).json(post);

    } catch (error) {
        return res.status(500).json({message:`like error : ${error}`})
    }
}


export const comment = async(req, res)=>{
    try {
        let postId = req.params.id;
        let userId = req.userId;
        const { content } = req.body;

        const post = await Post.findByIdAndUpdate(
            postId,
            {
                $push: {
                    comment: {
                        content: content,
                        user: userId
                    }
                }
            },
            { new: true, runValidators: true }
        ).populate("comment.user", "firstName lastName profileImage headlines");

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        return res.status(200).json(post);

    } catch (error) {
        return res.status(200).json({message: `Comment Error: ${error}`})
    }
}