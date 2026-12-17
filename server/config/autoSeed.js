const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Resource = require('../models/Resource');
const { verifiedResources } = require('./seedData');

const getSeedState = () => {
  if (!globalThis.__sakhiSeedState) {
    globalThis.__sakhiSeedState = { seeded: false, promise: null };
  }
  return globalThis.__sakhiSeedState;
};

// Runs safely once per warm runtime so fresh cloud databases (e.g., MongoDB Atlas)
// are populated automatically without ever overwriting existing admin/resource data.
const seedIfEmpty = async () => {
  const state = getSeedState();
  if (state.seeded) return;

  if (!state.promise) {
    state.promise = (async () => {
      const adminCount = await User.countDocuments({ role: 'admin' });
      if (adminCount === 0) {
        const hashedPassword = await bcrypt.hash('Admin@123', 10);
        try {
          await User.create({
            name: 'SakhiSethu Admin',
            email: 'admin@sakhisethu.org',
            password: hashedPassword,
            role: 'admin'
          });
          console.log('Auto-seeded default Admin account (admin@sakhisethu.org)');
        } catch (error) {
          if (error?.code !== 11000) throw error;
        }
      }

      const resourceCount = await Resource.countDocuments();
      if (resourceCount === 0) {
        await Resource.insertMany(verifiedResources);
        console.log(`Auto-seeded ${verifiedResources.length} verified official resources`);
      }

      state.seeded = true;
    })();
  }

  try {
    await state.promise;
  } catch (error) {
    state.promise = null;
    console.error('Auto-seed check failed:', error.message);
  }
};

module.exports = seedIfEmpty;
