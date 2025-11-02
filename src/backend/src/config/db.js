const mongoose = require('mongoose');

async function connectDB(uri) {
  try {
    await mongoose.connect(uri, {
      // options can be added if needed
    });
    console.log('✅ MongoDB connected:', mongoose.connection.name); // should be 'autodilux'
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
