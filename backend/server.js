require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

connectDB();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '10kb' }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/tasks', require('./routes/tasks'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Taskr API is running ✅' }));

app.use((req, res) => res.status(404).json({ message: `Route ${req.originalUrl} not found` }));
app.use((err, req, res, next) => res.status(err.status || 500).json({ message: err.message || 'Internal server error' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Taskr API running on http://localhost:${PORT}`));
