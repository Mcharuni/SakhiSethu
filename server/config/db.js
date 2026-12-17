const mongoose = require('mongoose');

const getMongooseCache = () => {
  if (!globalThis.__sakhiMongooseCache) {
    globalThis.__sakhiMongooseCache = { conn: null, promise: null };
  }
  return globalThis.__sakhiMongooseCache;
};

const connectDB = async () => {
  const cache = getMongooseCache();

  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn;
  }

  if (cache.conn && mongoose.connection.readyState !== 1) {
    cache.conn = null;
  }

  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('MONGO_URI environment variable is not configured.');
  }

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(mongoUri, {
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 10000
      })
      .then((mongooseInstance) => {
        console.log('MongoDB Connected for SakhiSethu');
        return mongooseInstance;
      });
  }

  try {
    cache.conn = await cache.promise;
    return cache.conn;
  } catch (error) {
    cache.promise = null;
    console.error('MongoDB Connection Error:', error.message);
    throw error;
  }
};

module.exports = connectDB;
