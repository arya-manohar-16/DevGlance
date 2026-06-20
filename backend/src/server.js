import express from 'express'; 
import { ENV } from './lib/env.js';
import path from 'path';
import { connectDB } from './lib/db.js';
import cors from 'cors';
import {serve} from 'inngest/express';
import { inngest, functions } from './lib/inngest.js';
import { clerkMiddleware } from '@clerk/express'
import { protectRoute } from './middleware/protectRoute.js';
import chatRoutes from './routes/chatRoutes.js';
import sessionRoutes from "./routes/sessionRoutes.js"

const app = express();
const __dirname = path.resolve();

// middleware


app.use(express.json());
// credentials: true allows cookies to be sent in cross-origin requests, which is necessary for authentication
app.use(cors({origin: [ENV.CLIENT_URL, "http://localhost:5173",], credentials: true}));
app.use(clerkMiddleware()); // this adds auth field to req object: req.auth()

app.use('/api/inngest', serve({client:inngest, functions}));
app.use('/api/chat', chatRoutes);
app.use('/api/sessions', sessionRoutes);

app.get('/health', (req, res) => {
    res.status(200).json({ msg: 'api is up and running!' });
});
//when we pass an array of middleware to express it automatically runs them in order. So first requireAuth checks if user is authenticated, then our custom middleware fetches user from db and attaches to req object, and finally the route handler sends a response with the user info.
app.get('/api/video-calls', protectRoute, (req, res) => {
    res.status(200).json({ msg: 'This is a protected route, you are authenticated!', user: req.user });
});

//make our app ready for deployment
if(ENV.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../frontend/dist')));
    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
    });
}



const startServer = async () => {
    try{ 
        await connectDB();
        app.listen(ENV.PORT,() => console.log(`Server is running on port ${ENV.PORT}`));
    } catch (error) {
        console.error(`Error starting server: ${error.message}`);
        process.exit(1);
    }
}

startServer();