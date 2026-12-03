# Checklist de cumplimiento de la consigna

Revisión actualizada el 03/12/2026 contra las cinco páginas de la consigna original.

## Aplicación y requisitos técnicos

- [x] Opción C: pedidos de un food truck.
- [x] Stack MERN: MongoDB/Mongoose, Express, React y Node.js.
- [x] Un repositorio con `frontend/` y `backend/`.
- [x] Modelo Pedido con cliente, ítems, total, estado y fecha.
- [x] Crear pedido con al menos un ítem y total calculado en el backend.
- [x] Avanzar en orden: recibido, en preparación, listo y entregado.
- [x] Impedir saltos, retrocesos y avances de un pedido entregado.
- [x] Listar pendientes no entregados del más antiguo al más nuevo.
- [x] Listado general requerido para poder listar el modelo.
- [x] Capas `routes`, `controllers`, `services` y `models`.
- [x] Formato uniforme de éxito y error con códigos HTTP correctos.
- [x] Frontend con capa de servicios y estados de carga, vacío y error.
- [x] Tests de integración para los tres endpoints y casos borde.
- [x] Tests de componentes del frontend.
- [x] `.env.example`, `.env` ignorado y búsqueda de secretos sin coincidencias.
- [x] Frontend y backend publicados en Render con base MongoDB Atlas.

## Proceso con IA

- [x] Trello enlazado en README; se registraron seis historias con criterios.
- [x] `CLAUDE.md` en la raíz con stack, estructura y reglas obligatorias.
- [x] `docs/prompts.md` ordenado y con el prompt de cinco partes.
- [x] Evolución visual registrada con las correcciones elegidas por la autora y las dos versiones de la scooter conservadas.
- [x] Plan revisado antes de implementar y ajustes documentados.
- [x] Correcciones reales documentadas: estados, concurrencia, compatibilidad de tests y error HTML/JSON.
- [x] Reflexión de 20 líneas que responde las cuatro preguntas.
- [x] Guardar capturas del plan revisado antes de implementar (`docs/evidencias/01-plan-claude-revisado-parte-1.png` y `01-plan-claude-revisado-parte-2.png`).
- [x] Guardar captura de los ajustes indicados antes de aprobar (`docs/evidencias/02-ajustes-del-plan.png`).
- [x] Captura y enlace visible del tablero de Trello (`docs/evidencias/03-trello-historias.png`).

## Entrega

- [x] Enlace al repositorio GitHub público: https://github.com/araceliasiscorvalan-wq/punto-burger-integrador
- [x] Frontend desplegado: https://punto-burger-8adp.onrender.com
- [x] API pública: https://punto-burger-api.onrender.com/api/orders
- [x] Captura del tablero de Trello (`docs/evidencias/03-trello-historias.png`).
- [x] Captura de `npm test` en verde del backend (`docs/evidencias/04-tests-backend.png`).
- [x] Captura de `npm test` en verde del frontend (`docs/evidencias/05-tests-frontend.png`).
- [x] Capturas recortadas de la aplicación desplegada: encabezado, carta/resumen y pedidos reales (`docs/evidencias/06-*.png`).
- [x] Captura recortada de la API pública con respuesta JSON (`docs/evidencias/07-api-publica.png`).
- [x] Captura recortada de MongoDB Atlas con `Cluster0` y la base `punto_burger` (`docs/evidencias/08-mongodb-atlas.png`).
- [x] `docs/prompts.md` y `docs/reflexion.md` incluidos.
- [x] README con opción, ejecución local y variables necesarias sin valores reales.

## Verificación local actual

- Backend: 6 suites y 40 tests aprobados.
- Frontend: 4 archivos y 17 tests aprobados.
- Build de producción de Vite aprobado.
- Diseño responsive comprobado a 390 px y 1280 px.
