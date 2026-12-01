const AppError = require('../errors/AppError');

function errorHandler(error, _req, res, _next) {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'El cuerpo de la solicitud contiene JSON inválido.',
        details: [],
      },
    });
  }

  const isKnownError = error instanceof AppError;
  const statusCode = isKnownError ? error.statusCode : 500;

  return res.status(statusCode).json({
    success: false,
    error: {
      code: isKnownError ? error.code : 'INTERNAL_ERROR',
      message: isKnownError ? error.message : 'Ocurrió un error inesperado.',
      details: isKnownError ? error.details : [],
    },
  });
}

module.exports = errorHandler;
