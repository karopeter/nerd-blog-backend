import mongoose, { mongo } from 'mongoose';

export const connectDatabase = async (): Promise<void> => {
    try {
      const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/nerd-app';

      await mongoose.connect(mongoUri);

      console.log("✅ MongoDB Connected successfully");

      mongoose.connection.on('error', (error) => {
        console.error('❌ MongoDB connection error:', error);
      });

      mongoose.connection.on('disconnected', () => {
        console.log('⚠️ MongoDB disconnected');
      });

    } catch (error) {
      console.error('❌ Failed to connect to MongoDB:', error);
      process.exit(1);
    }
};