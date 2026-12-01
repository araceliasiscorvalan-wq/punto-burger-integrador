# Reglas de trabajo con Claude

## Reglas obligatorias

1. **Plan antes de código.** No escribir código hasta que exista un plan por escrito y aprobado expresamente.
2. **Sin funcionalidades extra.** No agregar nada fuera de la consigna. Si parece faltar algo, proponerlo y esperar una decisión.
3. **Sin dependencias sin consultar.** Antes de instalar un paquete, informar su versión exacta, explicar para qué sirve y esperar aprobación.
4. **Tests intocables.** No modificar tests solamente para hacerlos pasar. Si uno falla, determinar si el problema está en el código o en el test y justificar cualquier cambio.
5. **Sin secretos.** No incluir credenciales reales en el código, el repositorio ni la documentación. Usar variables de entorno y archivos `.env.example` ficticios.

## Forma de trabajo

- Avanzar por fases e historias de usuario, con aprobación antes de cambiar de fase.
- Registrar en `docs/prompts.md` solamente prompts y resultados que realmente ocurrieron.
- Redactar `docs/reflexion.md` al final, en primera persona, junto con la autora y usando hechos reales.
- Configurar `0.0.0.0/0` en MongoDB Atlas solamente durante el deploy y después de pedir una nueva confirmación.

## Proyecto

Opción C: gestión de pedidos de un food truck con stack MERN. Permite crear pedidos, consultar pendientes, consultar el listado general y avanzar estados en una secuencia fija.

### Stack aprobado

- Backend: Node.js, Express 5, MongoDB Atlas y Mongoose; CommonJS.
- Frontend: React con Vite, JavaScript y CSS plano; ESM.
- Tests backend: Jest, Supertest y MongoDB Memory Server.
- Tests frontend: Vitest, React Testing Library y user-event.
- Deploy planificado: backend en Render y frontend en Vercel.
- Entorno general: Node.js 22.12 o superior. El equipo tiene Node v24.14.1.

### Arquitectura del backend

- Rutas: endpoints y middlewares.
- Middlewares: validaciones y manejo centralizado de errores.
- Controladores: traducción entre HTTP y servicios.
- Servicios: reglas de negocio.
- Modelos: esquema y persistencia con Mongoose.

### Reglas principales

- El backend calcula el total; cualquier `total` recibido se ignora y no se valida.
- La API usa decimales y el backend trabaja internamente con centavos enteros.
- Estados: `recibido` -> `en preparación` -> `listo` -> `entregado`.
- Pendientes: del más antiguo al más nuevo. Listado general: del más reciente al más antiguo.
- Validación manual, tipos estrictos y acumulación de errores.
- Éxito: `{ "success": true, "data": ... }`.
- Error: `{ "success": false, "error": { "code": "...", "message": "...", "details": [...] } }`.

### Ciclo de cada historia

1. Crear el andamiaje mínimo sin comportamiento.
2. Escribir el test.
3. Ejecutarlo y verificar que falla por la aserción esperada.
4. Implementar lo mínimo para que pase.
5. Volver a ejecutar los tests de la historia.
6. Ejecutar la suite completa para detectar regresiones.
7. Registrar el resultado y hacer un commit pequeño que nombre la historia.

### Variables de entorno

- Backend: `PORT`, `MONGODB_URI` y `CORS_ORIGIN`.
- Frontend: `VITE_API_URL`.
- Los archivos `.env` nunca se versionan.
