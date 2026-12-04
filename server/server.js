import { initDatabase } from './database.js';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import authRoutes from './routes/auth.js'
import postsRoutes from './routes/posts.js'

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
}));
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});
app.use('/api/auth', authRoutes);
app.use('/api/posts', postsRoutes);

try{
    await initDatabase();

    app.listen(3000, () =>{
        console.log("server listening on port 3000");
    });
}
catch(error){
    console.error("Server startup failed: ", error);
    process.exit(1);
}