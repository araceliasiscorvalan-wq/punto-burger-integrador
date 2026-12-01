const AppError = require('../errors/AppError');
const { hasAtMostTwoDecimals, toCents } = require('../utils/money');

function validateCreateOrder(req, _res, next) {
  const { customerName, items } = req.body;
  const details = [];

  if (
    typeof customerName !== 'string' ||
    customerName.trim() === '' ||
    customerName.trim().length > 80
  ) {
    details.push({ field: 'customerName', message: 'Debe ser un texto de entre 1 y 80 caracteres.' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    details.push({ field: 'items', message: 'Debe contener al menos un producto.' });
  } else {
    items.forEach((item, index) => {
      if (
        !item ||
        typeof item.name !== 'string' ||
        item.name.trim() === '' ||
        item.name.trim().length > 80
      ) {
        details.push({
          field: `items[${index}].name`,
          message: 'Debe ser un texto de entre 1 y 80 caracteres.',
        });
      }
      if (!item || !Number.isInteger(item.quantity) || item.quantity <= 0) {
        details.push({ field: `items[${index}].quantity`, message: 'Debe ser un entero mayor que cero.' });
      }
      if (
        !item ||
        typeof item.unitPrice !== 'number' ||
        !Number.isFinite(item.unitPrice) ||
        item.unitPrice < 0 ||
        !hasAtMostTwoDecimals(item.unitPrice)
      ) {
        details.push({
          field: `items[${index}].unitPrice`,
          message: 'Debe ser un número positivo con hasta dos decimales.',
        });
      }
    });

    let totalCents = 0;
    const hasUnsafeTotal = items.some((item) => {
      if (
        !item ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity <= 0 ||
        typeof item.unitPrice !== 'number' ||
        !Number.isFinite(item.unitPrice) ||
        item.unitPrice < 0 ||
        !hasAtMostTwoDecimals(item.unitPrice)
      ) {
        return false;
      }

      const lineTotal = item.quantity * toCents(item.unitPrice);
      totalCents += lineTotal;
      return !Number.isSafeInteger(lineTotal) || !Number.isSafeInteger(totalCents);
    });

    if (hasUnsafeTotal) {
      details.push({
        field: 'items',
        message: 'El total del pedido supera el límite permitido.',
      });
    }
  }

  if (details.length > 0) {
    return next(new AppError('Los datos enviados no son válidos.', 400, 'VALIDATION_ERROR', details));
  }

  req.validatedOrder = {
    customerName: customerName.trim(),
    items: items.map((item) => ({
      name: item.name.trim(),
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
  };

  return next();
}

module.exports = validateCreateOrder;
