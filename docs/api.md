# API de pedidos del food truck

> Estado: los cuatro endpoints de negocio, los errores generales y CORS están verificados con tests de integración.

- URL local prevista: `http://localhost:4000`.
- URL pública: pendiente.
- Todas las rutas usan JSON y comienzan con `/api`.

## Respuestas

Éxito:

```json
{ "success": true, "data": {} }
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "CODIGO",
    "message": "Mensaje en español",
    "details": []
  }
}
```

`details` se usa para los errores de validación y reúne objetos con `field` y `message`.

## Endpoints planificados

| Método | Ruta | Éxito | Errores |
|---|---|---|---|
| POST | `/api/orders` | 201 + pedido | 400 `VALIDATION_ERROR`, 400 `INVALID_JSON` |
| GET | `/api/orders` | 200 + todos, más reciente primero | 500 `INTERNAL_ERROR` |
| GET | `/api/orders/pending` | 200 + no entregados, más antiguo primero | 500 `INTERNAL_ERROR` |
| PATCH | `/api/orders/:id/advance` | 200 + pedido actualizado | 400 `INVALID_ID`, 404 `ORDER_NOT_FOUND`, 409 `INVALID_STATE_TRANSITION`, 500 `INTERNAL_ERROR` |
| Otra | cualquier ruta | — | 404 `ROUTE_NOT_FOUND` |

Los errores `INVALID_JSON` y `ROUTE_NOT_FOUND` usan el mismo formato JSON que los errores de negocio. Un origen diferente de `CORS_ORIGIN` responde 403 `CORS_ORIGIN_NOT_ALLOWED`; las solicitudes sin cabecera `Origin`, como las internas o de servidor a servidor, se permiten.

## Pedido

La salida pública tendrá `id`, `customerName`, `items[{ name, quantity, unitPrice }]`, `total`, `status` y `createdAt`. Los valores monetarios se expresan como decimales en la API y como centavos enteros internamente.

## Reglas de creación

- `customerName`: string, no vacío después de `trim`, máximo 80 caracteres.
- `items`: array con al menos un objeto.
- `items[].name`: string no vacío, máximo 80 caracteres.
- `items[].quantity`: number entero mayor a 0.
- `items[].unitPrice`: number finito, mayor o igual a 0, máximo dos decimales.
- Los tipos son estrictos: no se convierten strings a números.
- `total`, `status`, `id`, `createdAt` y campos extra del cliente se ignoran.
- El total calculado internamente debe caber como entero seguro en centavos.

## Avance

Body:

```json
{ "currentStatus": "recibido" }
```

- Secuencia: `recibido` -> `en preparación` -> `listo` -> `entregado`.
- El cliente no elige el destino.
- El cliente envía `currentStatus`, que representa el estado que está viendo; el servidor decide el siguiente.
- Se verifica: formato del ID, existencia y estado actual.
- Dos avances simultáneos no pueden saltear un estado.
