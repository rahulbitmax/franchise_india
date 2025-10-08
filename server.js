import express from 'express';
//import mongoose from 'mongoose';
import dotenv from 'dotenv';
import franchisorRoutes from './routes/franchisorRoutes';
import dbConfig from './config/db';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
dbConfig();

// Routes
app.use('/api/franchisors', franchisorRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});