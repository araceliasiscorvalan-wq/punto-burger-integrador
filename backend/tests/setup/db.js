const path = require('path');

process.env.MONGOMS_DOWNLOAD_DIR = path.join(__dirname, '..', '..', '.mongodb-binaries');

const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

function setupDb() {
  let mongoServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create({
      binary: { version: '7.0.14' },
    });
    await mongoose.connect(mongoServer.getUri());
  });

  afterEach(async () => {
    if (mongoose.connection.readyState !== 1) {
      return;
    }

    const collections = Object.values(mongoose.connection.collections);
    await Promise.all(collections.map((collection) => collection.deleteMany({})));
  });

  afterAll(async () => {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });
}

module.exports = { setupDb };
