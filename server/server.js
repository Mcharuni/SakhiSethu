const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const seedIfEmpty = require('./config/autoSeed');

const app = express();

const allowedOrigins = (process.env.CLIENT_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const corsOptions = allowedOrigins.length
  ? { origin: allowedOrigins, credentials: true }
  : {};

app.use(cors(corsOptions));
app.use(express.json());

// Ensure MongoDB connection & initial seed are ready before database-backed routes run
const ensureDbMiddleware = async (req, res, next) => {
  try {
    await connectDB();
    await seedIfEmpty();
    return next();
  } catch (error) {
    console.error('Database initialization error:', error.message);
    return res.status(500).json({
      message: 'Database connection unavailable. Please verify MONGO_URI configuration.'
    });
  }
};

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', ensureDbMiddleware, require('./routes/authRoutes'));
app.use('/api/resources', ensureDbMiddleware, require('./routes/resourceRoutes'));

// Unknown /api routes return clean JSON 404
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Serve built React frontend in non-Vercel single-service deployments (e.g., Render)
const clientDistPath = path.resolve(__dirname, '../client/dist');
const clientIndexHtml = path.join(clientDistPath, 'index.html');

if (!process.env.VERCEL && fs.existsSync(clientIndexHtml)) {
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

// Explicit error middleware so unexpected errors return clean JSON in serverless & local modes
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err?.message || err);
  if (res.headersSent) {
    return next(err);
  }
  return res.status(err?.status || 500).json({
    message: err?.message || 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    await seedIfEmpty();
    app.listen(PORT, () => console.log(`SakhiSethu server running on port ${PORT}`));
  } catch (error) {
    console.error('Failed to start SakhiSethu server:', error.message);
    process.exit(1);
  }
};

if (!process.env.VERCEL && require.main === module) {
  startServer();
}

module.exports = app;
