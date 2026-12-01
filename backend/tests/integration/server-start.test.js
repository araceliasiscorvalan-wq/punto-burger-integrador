const path = require('path');

process.env.MONGOMS_DOWNLOAD_DIR = path.join(__dirname, '..', '..', '.mongodb-binaries');

const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { startServer, stopServer } = require('../../src/server');

describe('inicio y cierre del servidor', () => {
  test('no inicia si falta MONGODB_URI', async () => {
    await expect(startServer({ port: 0, mongodbUri: '' })).rejects.toMatchObject({
      code: 'MISSING_MONGODB_URI',
    });
    expect(mongoose.connection.readyState).toBe(0);
  });

  test('conecta MongoDB antes de escuchar y se cierra limpiamente', async () => {
    const mongoServer = await MongoMemoryServer.create({
      binary: { version: '7.0.14' },
    });
    let httpServer;

    try {
      httpServer = await startServer({ port: 0, mongodbUri: mongoServer.getUri() });

      expect(httpServer.listening).toBe(true);
      expect(httpServer.address().port).toEqual(expect.any(Number));
      expect(mongoose.connection.readyState).toBe(1);
    } finally {
      if (httpServer) {
        await stopServer(httpServer);
      }
      await mongoServer.stop();
    }

    expect(mongoose.connection.readyState).toBe(0);
    expect(httpServer.listening).toBe(false);
  });
});
