import express from 'express';
import { isAuth } from '../middlewares/isAuth.js';
import { acceptConnection, getConnections, rejectConnection, sendConnection } from '../controllers/connection.controllers.js';
const connectionRoute = express.Router();

connectionRoute.get("/send/:id", isAuth, sendConnection);
connectionRoute.get("/getconnections", isAuth, getConnections);
connectionRoute.get("/accept/:id", isAuth, acceptConnection);
connectionRoute.get("/reject/:id", isAuth, rejectConnection);

export default connectionRoute;