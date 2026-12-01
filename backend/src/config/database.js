const mongoose = require('mongoose');

async function connectDatabase(mongodbUri) {
  if (typeof mongodbUri !== 'string' || mongodbUri.trim() === '') {
    const error = new Error('Falta configurar la variable MONGODB_URI.');
    error.code = 'MISSING_MONGODB_URI';
    throw error;
  }

  await mongoose.connect(mongodbUri);
}

async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

module.exports = { connectDatabase, disconnectDatabase };
