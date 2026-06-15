import express from 'express'; 
import { ENV } from './lib/env.js';
import path from 'path';
import { connectDB } from './lib/db.js';
import cors from 'cors';
import {serve} from 'inngest/express';
import { inngest, functions } from './lib/inngest.js';

const app = express();
const __dirname = path.resolve();

// middleware
app.use(express.json());
// credentials: true allows cookies to be sent in cross-origin requests, which is necessary for authentication
app.use(cors({origin: ENV.CLIENT_URL, credentials: true}));

app.use('/api/inngest', serve({client:inngest, functions}));

app.get('/health', (req, res) => {
    res.status(200).json({ msg: 'api is up and running!' });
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