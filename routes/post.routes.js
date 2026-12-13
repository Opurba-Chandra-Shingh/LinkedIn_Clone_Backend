import express from 'express';
import { comment, createPost, getLikes, getPost } from '../controllers/post.controller.js';
import { isAuth } from '../middlewares/isAuth.js';
import upload from '../middlewares/multer.js';

const postRoute = express.Router();

postRoute.post('/create',isAuth, upload.single('image'),createPost);
postRoute.get('/getposts',isAuth, getPost);

postRoute.get('/like/:id', isAuth, getLikes);
postRoute.post('/comment/:id', isAuth, comment);

export default postRoute;