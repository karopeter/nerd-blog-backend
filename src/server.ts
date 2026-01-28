import dotenv from 'dotenv';
dotenv.config(); 


import express, { Application } from 'express';
import cors from 'cors';
import { connectDatabase } from './config/database';
import postRoutes from './routes/post.routes';
import  { errorHandler, notFound } from './middleware/errorHandler';



const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware 
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes 
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

app.use('/api/posts', postRoutes);

// Error handling 
app.use(notFound);
app.use(errorHandler);

// Start Server 
const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    })
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();