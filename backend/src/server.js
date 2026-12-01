require('dotenv').config({ quiet: true });

const app = require('./app');
const { connectDatabase, disconnectDatabase } = require('./config/database');

async function startServer({ port = process.env.PORT || 4000, mongodbUri = process.env.MONGODB_URI } = {}) {
  await connectDatabase(mongodbUri);

  return new Promise((resolve, reject) => {
    const httpServer = app.listen(port, '0.0.0.0', () => resolve(httpServer));

    httpServer.once('error', async (error) => {
      await disconnectDatabase();
      reject(error);
    });
  });
}

async function stopServer(httpServer) {
  if (httpServer?.listening) {
    await new Promise((resolve, reject) => {
      httpServer.close((error) => (error ? reject(error) : resolve()));
    });
  }

  await disconnectDatabase();
}

async function run() {
  try {
    const httpServer = await startServer();
    const address = httpServer.address();
    console.log(`Servidor iniciado en el puerto ${address.port}.`);

    const shutdown = async () => {
      await stopServer(httpServer);
      process.exit(0);
    };

    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
  } catch (error) {
    console.error(`No se pudo iniciar el servidor: ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  run();
}

module.exports = { startServer, stopServer };
