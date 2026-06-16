import { clerkMiddleware, clerkClient, requireAuth, getAuth } from '@clerk/express';
import User from '../models/User.js';

export const protectRoute = [
    requireAuth(), // Ensure the user is authenticated. if not then the user is redirected to home page. This middleware adds auth() method to req object which we can use to get user info.
    async(req,res,next) => {
        try {
            const clerkId = req.auth().userId; // Get the Clerk user ID from the request
            if(!clerkId) {
                return res.status(401).json({ msg: 'Unauthorized: No user ID found' });
            }
            //find user in db by clerk id
            const user = await User.findOne({ clerkId });
            if(!user) {
                return res.status(404).json({ msg: 'User not found' });
            }
            //attach user to req object for use in next middleware or route handler
            req.user = user;
            next();
        }catch (error) {
            console.error('Error in protectRoute middleware:', error);
            res.status(500).json({ msg: 'Internal Server error' });
        }
    }
]

//this is an array because we want to use multiple middleware functions: requireAuth to check if user is authenticated and then our custom function to fetch user from db and attach to req object. In server.js, we will use this protectRoute middleware for any route we want to protect.