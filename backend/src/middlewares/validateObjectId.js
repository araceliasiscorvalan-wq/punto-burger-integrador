const mongoose = require('mongoose');
const AppError = require('../errors/AppError');

function validateObjectId(req, _res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return next(new AppError('El ID del pedido no tiene un formato válido.', 400, 'INVALID_ID'));
  }

  return next();
}

module.exports = validateObjectId;
