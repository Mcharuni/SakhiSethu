const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');
const Resource = require('./models/Resource');
const { verifiedResources } = require('./config/seedData');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await User.deleteMany({});
    await Resource.deleteMany({});

    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    await User.create({
      name: 'SakhiSethu Admin',
      email: 'admin@sakhisethu.org',
      password: hashedPassword,
      role: 'admin'
    });

    await Resource.insertMany(verifiedResources);
    console.log(
      `Seeded Admin (admin@sakhisethu.org / Admin@123) and ${verifiedResources.length} verified official resources!`
    );
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Database seed failed:', err.message);
    process.exit(1);
  }
};

seedDatabase();
