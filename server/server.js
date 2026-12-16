const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const seedIfEmpty = require('./config/autoSeed');

const app = express();

const corsOptions = process.env.CLIENT_ORIGIN
  ? { origin: process.env.CLIENT_ORIGIN.split(',').map((o) => o.trim()), credentials: true }
  : {};

app.use(cors(corsOptions));
app.use(express.json());

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/resources', require('./routes/resourceRoutes'));

// Unknown /api routes return clean JSON 404
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Serve built React frontend in production (single-service Render deployment)
const clientDistPath = path.resolve(__dirname, '../client/dist');
const clientIndexHtml = path.join(clientDistPath, 'index.html');

if (fs.existsSync(clientIndexHtml)) {
  app.use(express.static(clientDistPath));
  app.use((req, res, next) => {
    if (req.method === 'GET') {
      return res.sendFile(clientIndexHtml);
    }
    return next();
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      name: 'SakhiSethu API',
      slogan: 'Yatra naryantu pujyante ramante tatra devata',
      status: 'running'
    });
  });
}

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await seedIfEmpty();
  app.listen(PORT, () => console.log(`SakhiSethu server running on port ${PORT}`));
};

startServer();
