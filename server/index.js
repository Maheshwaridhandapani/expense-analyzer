import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import expenseRoutes from './routes/expenses.js';
import budgetRoutes from './routes/budget.js';
import analyticsRoutes from './routes/analytics.js';
import ocrRoutes from './routes/ocr.js';
import adviceRoutes from './routes/advice.js';
import goalRoutes from './routes/goals.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.set('debug', true);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connection Attempt Finalized"))
  .catch(err => console.error("Initial MongoDB Connection Error:", err.message));

mongoose.connection.on('connected', () => {
    console.log('Mongoose default connection open to ' + process.env.MONGO_URI.split('@')[1]);
});

mongoose.connection.on('error', (err) => {
    console.error('Mongoose default connection error: ' + err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose default connection disconnected');
});

app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/budget', budgetRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/ocr', ocrRoutes);
app.use('/api/advice', adviceRoutes);
app.use('/api/goals', goalRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
