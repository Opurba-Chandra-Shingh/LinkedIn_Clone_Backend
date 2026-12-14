import Connection from "../models/connection.model.js";
import User from "../models/user.model.js";



export const sendConnection = async (req, res) => {
    const sender = req.userId;
    const receiver = req.params.id;
    const status = "pending";

    try {
        const senderUser = await User.findById(sender);

        if (sender == receiver) {
            return res.status(400).json({ message: "You can't send request yourself" });
        }

        if (senderUser.connection.includes(receiver)) {
            return res.status(400).json({ message: "You are already connected" });
        }

        const existingConnection = await Connection.findOne({
            sender,
            receiver,
            status
        })

        if (existingConnection) {
            return res.status(400).json({ message: "request already sent" });
        }

        const existingConnection2 = await Connection.findOne({
            sender: receiver,
            receiver: sender,
            status
        })

        if (existingConnection2) {
            return res.status(400).json({ message: "The user already sent you connection request" });
        }

        const newConnection = await Connection.create({
            sender,
            receiver,
            status
        })

        console.log("newConnection ; ", newConnection);

        return res.status(200).json({ message: "request sent", newConnection });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "request sent related error", error });
    }

}


export const getConnections = async (req, res) => {
    try {
        const allConnections = await Connection.find();
        return res.status(200).json(allConnections);
    } catch (error) {
        return res.status(500).json({ message: "get connections related error", error });
    }
}

export const acceptConnection = async(req, res)=>{
    try {
        const sender = req.params.id;
        const accepter = req.userId;


        const connection = await Connection.findOne({
            sender,
            receiver: accepter,
            status: "pending"
        })

        if(!connection){
            console.log("Connect request does not found");
            return res.status(500).json({message: "Connect request does not found"});
        }

        // console.log("Connection found : ", connection);
        connection.status = "accepted";
        await connection.save();

        await User.findByIdAndUpdate(accepter,{
            $push:{
                connection: sender
            }
        })

        await User.findByIdAndUpdate(sender,{
            $push:{
                connection: accepter
            }
        })

        return res.status(200).json({message: "Request accepted", connection})

    } catch (error) {
            console.log(error);
            return res.status(500).json({message: "Error from Request Acception"});
    }
}


export const rejectConnection = async(req, res)=>{
    try {
        const sender = req.params.id;
        const accepter = req.userId;


        const connection = await Connection.findOne({
            sender,
            receiver: accepter,
            status: "pending"
        })

        if(!connection){
            console.log("Connect request does not found");
            return res.status(500).json({message: "Connect request does not found"});
        }

        // console.log("Connection found : ", connection);
        connection.status = "rejected";
        await connection.save();

        return res.status(200).json({message: "Request rejected", connection})

    } catch (error) {
            console.log(error);
            return res.status(500).json({message: "Error from Request Rejection"});
    }
}