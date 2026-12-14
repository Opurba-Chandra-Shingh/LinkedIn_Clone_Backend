import express from 'express';
import { isAuth } from '../middlewares/isAuth.js';
import { sendConnection } from '../controllers/connection.controllers.js';
const connectionRoute = express.Router();

connectionRoute.get("/send/:id", isAuth, sendConnection);

export default connectionRoute;