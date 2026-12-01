const AppError = require('../errors/AppError');

const corsOptions = {
  origin(origin, callback) {
    if (!origin || origin === process.env.CORS_ORIGIN) {
      return callback(null, true);
    }

    return callback(
      new AppError('El origen de la solicitud no está permitido.', 403, 'CORS_ORIGIN_NOT_ALLOWED')
    );
  },
};

module.exports = corsOptions;
