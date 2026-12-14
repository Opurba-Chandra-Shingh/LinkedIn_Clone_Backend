import Connection from "../models/connection.model.js";
import User from "../models/user.model.js";



export const sendConnection = async (req, res) => {
    const sender = req.userId;
    const receiver = req.params.id;
    const status = "pending";

    try {
        const senderUser = await User.findById(sender);

        if (sender == receiver) {
            return res.status(500).json({ message: "You can't send request yourself" });
        }

        if (senderUser.connection.includes(receiver)) {
            return res.status(500).json({ message: "You are already connected" });
        }

        const existingConnection = await Connection.findOne({
            sender,
            receiver,
            status
        })

        if (existingConnection) {
            return res.status(500).json({ message: "request already sent" });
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