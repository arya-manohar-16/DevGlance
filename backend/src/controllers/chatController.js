import { chatClient } from "../lib/stream.js";

export async function getStreamToken(req,res)  {
    try {
        //use clerkId for stream and not mongoDB cuz it should match in the stream
        const token = chatClient.createToken(req.user.clerkId);
        res.status(200).json({
            token: token,
            userId: req.user.clerkId,
            userName: req.user.name,
        });
    } catch (error) {
        console.error('Error generating Stream token:', error);
        res.status(500).json({ msg: 'Internal Server error' });
    }
} 