# Punto Burger · Gestión de pedidos

Trabajo integrador, opción C: gestión de pedidos de un food truck con stack MERN. La identidad visual elegida para la aplicación es **Punto Burger**.

La aplicación permitirá crear pedidos, consultar los pendientes del más antiguo al más nuevo, ver el listado general del más reciente al más antiguo y avanzar cada pedido por `recibido`, `en preparación`, `listo` y `entregado`. El total siempre se calcula en el backend.

> Estado actual: aplicación full-stack implementada, revisada localmente y desplegada en Render con MongoDB Atlas. El backend tiene 40 pruebas aprobadas y el frontend integrado, responsive y accesible tiene 17. La documentación y las evidencias finales están completas.

## Funcionalidades principales

- Crear pedidos manualmente o elegir hamburguesas desde una carta visual.
- Recorrer un carrusel responsive con fotos originales, ingredientes y precios.
- Sumar una opción al pedido y aumentar su cantidad al repetirla.
- Ver en tiempo real la cantidad seleccionada y un total estimado antes de crear el pedido.
- Consultar pedidos pendientes y avanzar sus estados en el orden permitido.
- Consultar el historial general, con el total calculado únicamente en el backend.
- Interfaz responsive con identidad propia, fondo de comidas y recursos guardados localmente.

## Requisitos

- Node.js 22.12 o superior. Entorno verificado: v24.14.1.
- npm.
- MongoDB Atlas para producción.

## Instalación

```bash
git clone <url-del-repositorio>
cd food-truck-integrador-final/backend
npm install
cd ../frontend
npm install
```

## Variables de entorno

Copiar cada `.env.example` como `.env` y completar los valores localmente. Nunca subir archivos `.env`.

| Proyecto | Variable | Uso |
|---|---|---|
| Backend | `PORT` | Puerto local |
| Backend | `MONGODB_URI` | Conexión con MongoDB |
| Backend | `CORS_ORIGIN` | Único origen permitido del frontend |
| Frontend | `VITE_API_URL` | Origen de la API, sin `/api` ni barra final |

## Ejecución local

Crear los archivos de entorno a partir de los ejemplos, completar `MONGODB_URI` y ejecutar cada proyecto en una terminal distinta.

Backend, desde `backend/`:

```bash
npm run dev
npm start
npm test
```

Frontend, desde `frontend/`:

```bash
npm run dev
npm run build
npm test
```

En desarrollo, Vite reenvía las solicitudes `/api` a `http://127.0.0.1:4000`. En producción, `VITE_API_URL` debe contener la URL pública del backend.

## Documentación

- `CLAUDE.md`: reglas de trabajo.
- `docs/prompts.md`: registro real del proceso con Claude.
- `docs/api.md`: contrato verificado de la API.
- `docs/reflexion.md`: reflexión final en primera persona.
- `docs/checklist-consigna.md`: auditoría punto por punto contra la consigna.
- `docs/evidencias/`: capturas requeridas por la consigna.

## Enlaces

- Trello: https://trello.com/b/piAAlwq7/food-truck-proyecto-integrador
- Repositorio: https://github.com/araceliasiscorvalan-wq/punto-burger-integrador
- Frontend publicado: https://punto-burger-8adp.onrender.com
- API publicada: https://punto-burger-api.onrender.com/api/orders
