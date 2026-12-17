const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Resource = require('../models/Resource');
const { verifiedResources } = require('./seedData');

// Runs safely on startup so fresh cloud databases (e.g., MongoDB Atlas on Render Free Tier)
// are populated automatically without ever overwriting existing admin/resource data.
const seedIfEmpty = async () => {
  try {
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash('Admin@123', 10);
      await User.create({
        name: 'SakhiSethu Admin',
        email: 'admin@sakhisethu.org',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Auto-seeded default Admin account (admin@sakhisethu.org)');
    }

    const resourceCount = await Resource.countDocuments();
    if (resourceCount === 0) {
      await Resource.insertMany(verifiedResources);
      console.log(`Auto-seeded ${verifiedResources.length} verified official resources`);
    }
  } catch (error) {
    console.error('Auto-seed check failed:', error.message);
  }
};

module.exports = seedIfEmpty;
