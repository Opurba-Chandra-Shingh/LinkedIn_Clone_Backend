import jwt from "jsonwebtoken";

export const isAuth = async(req, res, next)=>{
    const jwtSecret = process.env.JWT_SECRET;
    console.log("jwtSecret:", jwtSecret);
    
    try {
        const {token} = req.cookies;
        if(!token){
            return res.status(400).json({message: "User doesn't have token"});
        }

        const verifyToken =jwt.verify(token, jwtSecret);
        if(!verifyToken){
            return res.status(400).json({message: "User doesn't have valid token"});
        }
        console.log("verifyTOken: ", verifyToken);
        

        req.userId = verifyToken.userId;
        next();

    } catch (error) {
            return res.status(500).json({message: "Check Auth error, ", error});
    }
}