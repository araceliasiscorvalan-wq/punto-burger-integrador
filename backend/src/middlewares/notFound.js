const AppError = require('../errors/AppError');

function notFound(_req, _res, next) {
  return next(new AppError('La ruta solicitada no existe.', 404, 'ROUTE_NOT_FOUND'));
}

module.exports = notFound;
