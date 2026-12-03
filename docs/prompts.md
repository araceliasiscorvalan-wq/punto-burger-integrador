# Prompts usados y evolución del proyecto

Este archivo registra únicamente interacciones que ocurrieron realmente. Los prompts están escritos en primera persona, con un tono natural y el nivel técnico necesario para mostrar mis decisiones.

## 1. Inicio guiado del prompt

**Mi prompt:**

> Estoy preparando el trabajo final del módulo y elegí desarrollar la opción de pedidos para un food truck con el stack MERN. Mi idea es cargar un pedido con el nombre del cliente y sus ítems, calcular el total en el backend y avanzar por recibido, en preparación, listo y entregado. Antes de escribir código, quiero que me ayudes a convertir esta idea en un buen prompt. Haceme hasta seis preguntas concretas y después armemos el prompt final con Objetivo, Contexto, Restricciones, Formato esperado y Criterio de terminado.

**Resultado:** Claude hizo seis preguntas sobre precios, definición de pendiente, estados inválidos, validaciones, alcance del frontend y herramientas de tests. Respondí que no habría catálogo; que pendiente significa no entregado; que el avance sería automático; que usaríamos tipos estrictos; y que el frontend no tendría filtros, paginación ni detalle.

## 2. Ajustes propios al prompt final

**Mi pedido de corrección:**

> Quiero corregir tres puntos antes de aprobarlo: cualquier total enviado por el cliente se ignora siempre; un ID con formato inválido responde 400 y uno válido sin pedido responde 404; y el listado general se ordena del más reciente al más antiguo.

**Resultado:** Claude incorporó los tres cambios y quedó aprobado un prompt final dividido en cinco partes.

## 3. Prompt final aprobado con las cinco partes

Este es el prompt final que construí después de responder las preguntas de Claude y pedir mis propios ajustes.

### Objetivo

> Quiero implementar una aplicación MERN para gestionar pedidos de un food truck. Una persona debe poder cargar un pedido con el nombre del cliente y sus ítems, consultar los pedidos pendientes, consultar el listado general y avanzar cada pedido por una secuencia fija de estados. Antes de escribir código, devolveme un plan con estructura, modelo, endpoints, validaciones, tests y orden de implementación, y esperá mi aprobación.

### Contexto

> Es el trabajo final del módulo y necesito demostrar no solo que la aplicación funciona, sino también cómo dirigí y revisé el trabajo con IA. El stack es Node.js, Express, MongoDB con Mongoose y React con Vite. Un pedido tiene cliente, ítems con nombre, cantidad y precio unitario, total, estado y fecha. No existe un catálogo. El backend calcula el total y los estados son recibido, en preparación, listo y entregado.

### Restricciones

> No agregues autenticación, pagos, catálogo, edición, borrado, filtros, paginación ni otras funciones que no pide la consigna. Cualquier `total` enviado por el cliente se ignora siempre. Un ID inválido responde 400 y uno válido pero inexistente responde 404. No instales dependencias sin consultarme, no uses secretos reales y no modifiques tests solamente para hacerlos pasar. El backend debe separar routes, controllers, services y models, con errores centralizados. Para evitar errores de punto flotante, trabajá internamente con centavos enteros.

### Formato esperado

> Trabajá en dos etapas. Primero entregá solamente un plan con estructura de carpetas, modelo, tabla de endpoints, validaciones, casos de prueba, orden de implementación, riesgos y supuestos. Después de mi aprobación, implementá historia por historia usando tests primero. En cada paso indicá archivos, código, tests, comando de ejecución y resultado esperado.

### Criterio de terminado

> El trabajo termina cuando se pueden crear pedidos, ver pendientes del más antiguo al más nuevo, ver el listado general del más reciente al más antiguo y avanzar estados sin saltear ni retroceder. El total debe calcularse únicamente en el backend. Los errores 400, 404 y 409 y el formato común deben funcionar. Los tests de integración y componentes deben pasar, el frontend debe mostrar carga, vacío y error, la aplicación debe estar publicada con MongoDB Atlas, no debe haber secretos y deben estar completos README, prompts, reflexión y evidencias.

## 4. Revisión del primer plan

**Mi prompt principal de revisión:**

> Revisé tu plan contra la consigna original y todavía no lo apruebo. Necesito que cubra todo el entregable: deploy de frontend y backend con MongoDB Atlas; `CLAUDE.md`; `docs/prompts.md`; `docs/api.md`; una reflexión de 15 a 25 líneas; evidencias; tests primero historia por historia; una revisión real del código; seguridad, variables de entorno y CORS; README y checklist final. Mantené la arquitectura por capas, el formato uniforme, el total calculado en backend, los estados y los códigos 400, 404 y 409. No escribas código ni instales dependencias todavía.

**Resultado:** Claude produjo un plan v2 con la sección “Ajustes que hice después de la revisión”, agregó deploy con Atlas, Render y Vercel y cubrió el proceso completo.

## 5. Correcciones finales del plan

**Mi prompt:**

> Antes de aprobar el plan, corregí que el total del cliente se ignora y no se valida; registrá que Trello ya existe con seis historias; indicá que la captura se toma después de aprobar; no inventes la reflexión; registrá Node v24.14.1; y dejá 0.0.0.0/0 para la etapa de deploy con una nueva confirmación. Las versiones exactas de todas las dependencias deben informarse antes de instalar.

**Resultado:** Claude aplicó las correcciones y marcó el plan como listo. Luego lo aprobé expresamente.

## 6. Dependencias

**Mi indicación:**

> Después de aprobar el plan, presentame únicamente la lista exacta de dependencias y versiones, separadas entre producción y desarrollo, con una explicación breve. No instales nada hasta mi aprobación.

**Resultado:** se verificaron versiones compatibles. Se eligió `jsdom` 29.1.1 por compatibilidad con Node v24.14.1, se agregó `@testing-library/dom` como peer obligatorio y Vite quedó como dependencia de desarrollo. Aprobé toda la lista y el uso de `--save-exact`.

## 7. Fase 0

**Mi prompt:**

> Apruebo expresamente la lista completa de dependencias y sus versiones exactas. Autorizo instalarlas con `--save-exact` y generar los `package-lock.json`. Avanzá únicamente con la Fase 0: proponé el contenido inicial de `CLAUDE.md`, `.gitignore`, README, package.json y `.env.example` de ambos proyectos y la documentación. La reflexión debe quedar como plantilla, sin inventar experiencias. No escribas lógica de negocio, endpoints, componentes ni tests de historias y detenete antes de H1.

**Resultado:** Claude propuso los contenidos y detectó que Vitest exige Node 22.12 o superior, por lo que ese valor quedó como mínimo general. La Fase 0 fue revisada antes de crear los archivos.

## Próximos registros

Se agregarán solamente después de que ocurran: ciclo rojo-verde de cada historia, revisión real, corrección de un problema comprobable, deploy, tests finales y reflexión.

## 8. Verificación de las instalaciones - 01/12/2026

Después de instalar las dependencias hice una verificación antes de avanzar. En el backend, `npm ls --depth=0` mostró todas las versiones exactas que había aprobado y los módulos se pudieron cargar correctamente. En el frontend también aparecieron las versiones esperadas, con una sola copia de React y Vite.

El frontend informó 0 vulnerabilidades. El backend informó 18 vulnerabilidades moderadas al ejecutar la auditoría completa, pero `npm audit --omit=dev` dio 0 vulnerabilidades. Esto significa que los avisos están en las herramientas de desarrollo y testing de Jest, no en las dependencias que van a ejecutar el servidor publicado.

| Proyecto | Resultado | Dependencia de origen | Uso | Decisión |
|---|---|---|---|---|
| Backend | 18 moderadas, 0 altas y 0 críticas | Jest y sus dependencias transitivas (`glob`, `minimatch` y otras) | Solo desarrollo y tests | Las documento y las monitoreo. No ejecuto `npm audit fix` ni cambio versiones sin revisar y aprobar el impacto. |
| Backend producción | 0 vulnerabilidades con `npm audit --omit=dev` | Express, Mongoose, CORS y dotenv | Servidor publicado | Sin cambios. |
| Frontend | 0 vulnerabilidades | React, Vite, Vitest y Testing Library | Aplicación y tests | Sin cambios. |

También apareció una advertencia de deprecación de `glob@10.5.0`. Comprobé que llega de forma indirecta desde Jest, a través de `babel-plugin-istanbul` y `test-exclude`. No es una dependencia que yo haya agregado directamente. Decidí no ocultar la advertencia ni forzar una actualización: la vamos a volver a revisar antes de la entrega.

## 9. H1: crear pedidos con tests primero - 01/12/2026

**Mi prompt de continuación:**

> Sigamos con H1 y respetemos el ciclo de tests primero. Empezá por las pruebas de integración de `POST /api/orders`: caso válido, total calculado en el backend, campos del cliente que se deben ignorar y validaciones. No avances con las otras rutas ni agregues funciones fuera del alcance. Primero quiero comprobar el rojo y después hacer la implementación mínima para que pase.

**Resultado del ciclo:** primero se creó una ruta todavía vacía y la prueba devolvió 404, que era el fallo esperado. Después se separó la solución en route, middleware de validación, controller, service y model. Los importes se guardan en centavos enteros, el estado inicial es `recibido` y cualquier `total`, `status`, `id`, `createdAt` o campo extra enviado por el cliente se ignora.

Durante la ejecución apareció un problema real de compatibilidad: Mongoose 9 usa una importación dinámica del driver de MongoDB dentro del entorno aislado de Jest. La primera conexión fallaba antes de ejecutar la lógica. Ajusté el script `npm test` para iniciar Jest con `--experimental-vm-modules` y dejé el binario de la base temporal dentro del proyecto. Después del ajuste, el resultado final fue: **1 suite aprobada y 20 tests aprobados**.

## 10. H2: consultar pedidos pendientes - 01/12/2026

**Mi prompt de continuación:**

> Sigamos con la segunda historia: consultar los pedidos pendientes. Quiero que primero escribamos las pruebas para `GET /api/orders/pending`. Tiene que devolver un array vacío si no hay datos, excluir los entregados, ordenar los demás del más antiguo al más nuevo y mantener el formato público de los pedidos. Comprobemos el rojo antes de implementar y después ejecutemos también toda la suite para detectar regresiones.

**Resultado:** las dos pruebas nuevas fallaron primero con 404 porque la ruta no existía. Después agregué el endpoint en la capa de rutas, el controlador y la consulta del servicio. La consulta excluye `entregado`, ordena por `createdAt` ascendente y reutiliza la misma transformación pública que la creación.

En esta historia también detecté que la constante decía `en_preparacion` y contenía un estado `cancelado` que no pertenecía al alcance aprobado. Lo corregí a `en preparación` y eliminé el estado extra para respetar exactamente la consigna. Resultado final: **2 suites aprobadas y 22 tests aprobados**.

## 11. H3: listado general de pedidos - 01/12/2026

**Mi prompt de continuación:**

> Sigamos con la tercera historia: el listado general de pedidos. Primero escribamos las pruebas para `GET /api/orders`. Debe responder con un array vacío cuando no hay datos, incluir todos los estados —también los entregados— y ordenar del más reciente al más antiguo. Quiero mantener el mismo formato público y volver a ejecutar toda la suite al final.

**Resultado:** las dos pruebas nuevas dieron 404 antes de la implementación. Después agregué la ruta, el controlador y una consulta del servicio sin filtro, ordenada por `createdAt` descendente. Reutilicé la transformación pública ya existente. Resultado final: **3 suites aprobadas y 24 tests aprobados**, sin regresiones en crear pedidos ni en el listado de pendientes.

## 12. H4: avanzar estados sin saltos - 01/12/2026

**Mi prompt de continuación:**

> Sigamos con la historia de avanzar estados. Primero quiero pruebas para ID inválido, ID válido inexistente, cada transición permitida, pedido ya entregado y dos avances simultáneos. El servidor tiene que decidir siempre el siguiente estado y dos solicitudes juntas no pueden hacer que el pedido salte un paso. Después ejecutemos toda la suite.

**Resultado:** las siete pruebas comenzaron fallando porque la ruta no existía. Implementé la validación del ObjectId, los errores 400, 404 y 409, y el mapa de transiciones.

La primera solución comparaba el estado leído antes de actualizar, pero la prueba simultánea demostró que dos solicitudes todavía podían terminar con 200 si la segunda leía después de la primera. También probé un bloqueo temporal y comprobé que no representaba correctamente el límite de una petición HTTP. Descarté ambas soluciones.

La solución final usa control optimista: el cliente envía `currentStatus`, que es el estado que está viendo, pero no elige el destino. El backend calcula el siguiente estado y MongoDB actualiza solamente si el valor almacenado todavía coincide. En dos solicitudes simultáneas con el mismo estado observado, una responde 200 y la otra 409. Resultado final: **4 suites aprobadas y 31 tests aprobados**.

## 13. H5: errores HTTP y CORS - 01/12/2026

**Mi prompt de continuación:**

> Sigamos con los errores generales y la seguridad básica del backend. Primero quiero pruebas para JSON mal formado, una ruta inexistente, el origen permitido por `CORS_ORIGIN` y un origen diferente. Todos los errores tienen que mantener el formato JSON común. No modifiques la lógica de pedidos.

**Resultado:** las cuatro pruebas fallaron inicialmente: el JSON inválido respondía 500, la ruta desconocida devolvía HTML y CORS todavía no estaba configurado. Agregué un middleware para 404, el reconocimiento específico del error de parseo JSON y una configuración de CORS que permite el origen configurado y rechaza otro con 403.

Las solicitudes sin cabecera `Origin` se mantienen permitidas porque pueden provenir de tests o de comunicación servidor a servidor. Resultado final: **5 suites aprobadas y 35 tests aprobados**.

## 14. Arranque y cierre del backend - 01/12/2026

**Mi prompt de continuación:**

> Antes de pasar al frontend quiero completar el arranque real del backend. Escribamos primero pruebas para comprobar que no inicia sin `MONGODB_URI`, que conecta MongoDB antes de escuchar y que cierra correctamente el servidor y la conexión. Tiene que usar las variables del `.env` y quedar preparado para Render.

**Resultado:** creé primero un andamiaje sin implementar y las dos pruebas fallaron como se esperaba. Después separé la conexión en `config/database.js` e implementé `startServer` y `stopServer`. El servidor escucha en `0.0.0.0`, usa el puerto del entorno y atiende `SIGINT` y `SIGTERM` para cerrar HTTP y MongoDB ordenadamente. También evité que dotenv imprima mensajes innecesarios durante los tests. Resultado final: **6 suites aprobadas y 37 tests aprobados**.

## 15. Frontend H1: formulario de pedidos - 01/12/2026

**Mi prompt de continuación:**

> Empecemos el frontend con React y tests primero. Quiero un formulario accesible para escribir el nombre del cliente, cargar uno o más productos con cantidad y precio, quitar productos agregados y enviar solamente esos datos a `POST /api/orders`. También tiene que mostrar carga, confirmación y el mensaje de error del backend. Todavía no hagamos los listados ni el diseño general.

**Resultado:** creé el componente inicialmente vacío y las cuatro pruebas fallaron por ausencia de los campos. Después implementé productos dinámicos, conversión de cantidad y precio a números, envío mediante `VITE_API_URL`, bloqueo del botón durante la espera y mensajes accesibles de éxito o error. El formulario se limpia después de una creación correcta. Resultado final: **1 archivo de test y 4 pruebas del frontend aprobadas**.

## 16. Frontend H2: pedidos pendientes - 01/12/2026

**Mi prompt de continuación:**

> Sigamos con la vista de pedidos pendientes y mantengamos tests primero. Necesito comprobar carga, lista vacía, error, datos del pedido y el botón para avanzar. Cada tarjeta debe mostrar cliente, productos, total, fecha y estado. Al avanzar tiene que enviar el estado actual y actualizar la tarjeta; si queda entregado, debe salir de pendientes.

**Resultado:** el componente comenzó vacío y las cinco pruebas fallaron. Después implementé la consulta a `GET /api/orders/pending`, tarjetas con información legible, formato monetario, mensajes de carga, vacío y error, y el avance mediante `PATCH`. El botón se deshabilita durante la actualización y el estado recibido se refleja sin recargar toda la página. Resultado final acumulado del frontend: **2 archivos de test y 9 pruebas aprobadas**.

## 17. Frontend H3: listado general - 01/12/2026

**Mi prompt de continuación:**

> Sigamos con el historial general y tests primero. Tiene que mostrar carga, estado vacío, error y todos los pedidos en el orden recibido desde el backend, incluidos los entregados. Cada tarjeta debe conservar cliente, productos, total, fecha y estado, pero esta vista no debe tener botones para avanzar.

**Resultado:** el componente vacío falló las cuatro pruebas iniciales. Después agregué la consulta a `GET /api/orders` y una vista de historial sin acciones, manteniendo el formato monetario y los estados legibles. Resultado final acumulado del frontend: **3 archivos de test y 13 pruebas aprobadas**.

## 18. Integración y diseño responsive - 01/12/2026

**Mi prompt de continuación:**

> Integre las tres funciones en la aplicación principal y respetemos exactamente la consigna. Quiero una cabecera simple, accesos a nuevo pedido, pendientes e historial, y un diseño responsive con identidad de food truck. No agregues autenticación, catálogo, filtros, pagos, edición, borrado ni ninguna función nueva. Al crear un pedido se tienen que actualizar las listas y al avanzar uno se tiene que actualizar el historial.

**Resultado:** primero hice una prueba de integración con `App` vacío y falló. Después conecté formulario, pendientes e historial mediante contadores de actualización, agregué el punto de entrada de Vite y apliqué estilos responsive con CSS plano. El diseño mantiene cuerpo de texto de 16 px, etiquetas accesibles y estados visibles, sin sumar funciones fuera del alcance.

La revisión visual local comprobó una columna y ausencia de desbordamiento horizontal a 390 px. A 1280 px, el contenido usa un máximo de 1200 px y la zona principal se divide en columnas de 531 px y 649 px. El build de Vite terminó correctamente. Resultado final acumulado: **4 archivos de test y 14 pruebas del frontend aprobadas**.

## 19. Revisión completa y correcciones - 01/12/2026

**Mi prompt de revisión:**

> Revisá todo el código contra la consigna original, no solamente contra nuestro plan. Corregí los problemas comprobables sin agregar funcionalidades nuevas. Quiero verificar los casos borde, la seguridad, los mensajes del frontend, los tests, el README, la reflexión y el checklist de entrega.

**Resultado:** durante la vista previa detecté que el frontend mostraba `Unexpected token '<'` cuando Vite devolvía HTML porque la API no estaba disponible. Primero agregué una prueba que reprodujo el error y después centralicé la lectura JSON para mostrar `No se pudo conectar con la API.`

La auditoría también encontró tres huecos: faltaban pruebas explícitas para cantidad negativa, intento de salto de estado y un total que superara el rango seguro de centavos. Agregué las pruebas, la del total falló primero con 201 y luego reforcé la validación manual y el esquema de Mongoose. El resultado final fue **40 tests del backend y 15 del frontend aprobados**.

Finalmente actualicé el README, redacté la reflexión con 20 líneas basadas en hechos reales y creé `docs/checklist-consigna.md`. Los únicos pendientes externos quedaron marcados: capturas, GitHub y deploy con MongoDB Atlas.

## 20. Ajuste visual con referencia argentina - 01/12/2026

**Mi prompt de diseño:**

> Quiero un diseño rojo inspirado en la energía de un local argentino de comida rápida como Mostaza, pero sin copiar el logo ni la marca. Usá rojo protagonista, blanco y amarillo, mantenelo moderno, legible y responsive, y no cambies las funciones de la consigna.

**Resultado:** cambié la cabecera y el hero a rojo, usé blanco para las superficies y el texto principal del hero, amarillo para acentos y mantuve las tarjetas claras. No se modificó ninguna función. Las 15 pruebas del frontend y el build continuaron aprobados.

## 21. Nueva paleta e identidad visual - 01/12/2026

**Mi prompt de diseño:**

> Quiero probar una paleta más fresca para comida rápida con naranja `#f4951f`, negro cálido `#1d150b`, verde `#006837`, rojo anaranjado `#fe3e00` y un rosa claro de fondo. Aplicala de forma equilibrada, moderna y responsive, sin modificar ninguna función ni requisito de la consigna.

**Resultado:** reemplacé la versión roja por la nueva paleta. El naranja quedó como protagonista, el negro cálido en la cabecera y los textos, el verde en acciones y estados positivos, el rojo anaranjado en acentos y el rosa claro en el fondo. La interfaz conservó el contraste y los estados siguen diferenciándose por texto además del color.

## 22. Nombre y logo propios - 01/12/2026

**Mi prompt de diseño:**

> El nombre anterior no tiene mucha coherencia con una aplicación de hamburguesas. Cambialo por **Punto Burger** y agregá un logo simple de hamburguesa que combine con la paleta. Quiero que sea una identidad propia y que no copie ninguna marca existente.

**Resultado:** actualicé el nombre visible, el título del navegador, la descripción de la página y la prueba de integración. También dibujé un ícono de hamburguesa con SVG dentro de la aplicación, por lo que no depende de una imagen externa ni de una marca ajena. La frase principal quedó como “Hamburguesas al punto, pedidos claros y cada entrega bajo control”.

## 23. Recorrido visual de los estados - 01/12/2026

**Mi prompt de diseño:**

> Los estados de arriba parecen opciones para tocar, pero en realidad son informativos. Quiero que se entiendan como el recorrido del pedido. Hacé un caminito curvo tipo ruta que conecte `1 Recibido`, `2 En preparación`, `3 Listo` y `4 Entregado`, en ese orden y sin convertirlos en botones.

**Resultado:** transformé el texto suelto en una lista ordenada y accesible con cuatro círculos numerados, unidos por una ruta curva punteada. Corregí la disposición responsive para que el camino se lea siempre de izquierda a derecha como 1, 2, 3 y 4. El cambio fue únicamente visual; el avance real continúa realizándose desde cada tarjeta de pedidos pendientes.

Después de estos ajustes se volvieron a ejecutar las pruebas: **15 tests del frontend aprobados** y build de producción correcto.

## 24. Primera propuesta de vehículo delivery - 02/12/2026

**Mi pedido inicial:**

> Me gustaría agregar una moto con una caja de delivery, pero quiero que realmente parezca una scooter y no un símbolo genérico. Tiene que combinar con Punto Burger y verse bien en el encabezado.

**Mi revisión:** la primera ilustración dibujada directamente en SVG no parecía una moto clara. No la aprobé y pedí específicamente una scooter de perfil, con conductor y caja trasera de reparto. A partir de esa corrección se generó una ilustración original roja y se guardó como `frontend/src/assets/delivery-scooter.png`. Conservo esta imagen como evidencia de la primera propuesta visual.

## 25. Cambio de contraste y versión final de la scooter - 02/12/2026

**Mi prompt de corrección:**

> Quiero volver al rojo total en el encabezado y que los colores de la moto y del chico sean otros para que se noten. Conservá la forma de scooter, el conductor y la caja de delivery.

**Resultado:** cambié la carrocería a verde, la caja y la ropa a crema y el casco a oscuro. La forma, la pose y la composición se mantuvieron. La versión final quedó guardada como `frontend/src/assets/delivery-scooter-green.png`. Decidí conservar también la versión roja porque muestra la comparación y las modificaciones que pedí hasta llegar al resultado actual.

## 26. Tamaño y ubicación de la ilustración - 02/12/2026

**Mis pedidos de ajuste:**

> Quiero que la moto esté arriba de “Así avanza cada pedido”, que sea un poco más chica y que se ajuste bien para mostrar una app bonita.

Después de verla integrada consideré que había quedado demasiado pequeña y pedí aumentarla aproximadamente un 18 %. La versión actual está centrada sobre el recorrido, permite distinguir la scooter y la caja y no tapa los estados. Cada ajuste se comprobó en la aplicación real y se volvieron a ejecutar los 15 tests del frontend.

## 27. Hamburguesa integrada a la identidad - 02/12/2026

**Mi propuesta:**

> Me gustaría que la “o” de Punto Burger fuera una hamburguesa. También quiero usar esa misma hamburguesa en el logo para que no haya dos símbolos diferentes.

**Resultado:** reemplacé visualmente la `o` por una hamburguesa SVG, manteniendo `Punto Burger` como nombre accesible. Después bajé el ícono para alinearlo con el renglón de las letras. Reutilicé exactamente el mismo dibujo dentro del logo circular de la cabecera para formar una identidad coherente.

## 28. Eslogan final - 02/12/2026

Antes de cambiar el texto pedí evaluar distintas alternativas. Descarté “Sabor bien argentino, pedidos al toque y entregas sin vueltas” porque no representaba el tono que buscaba. Después elegí expresamente:

> Hechas al momento, disfrutadas a lo grande.

**Resultado:** se reemplazó solamente el eslogan, sin modificar ninguna función. La suite del frontend continuó con **15 tests aprobados**.

## 29. Carta de hamburguesas - 03/12/2026

**Mi prompt de mejora:**

> La aplicación funciona, pero en “Nuevo pedido” no se ven las opciones de hamburguesas. Quiero agregar una carta corta y visual con el nombre, los ingredientes y el precio de cada una. Al tocar una opción tiene que cargarse automáticamente en el detalle del pedido y, si la vuelvo a elegir, aumentar la cantidad. Conservá también la carga manual para no limitar el sistema. No envíes datos visuales ni campos nuevos a la API: el backend debe seguir recibiendo solamente `customerName` e `items` y calculando el total. Mantené la paleta de Punto Burger, el diseño responsive, la accesibilidad de los botones y agregá una prueba de componente para esta interacción.

**Resultado:** incorporé las opciones Clásica Punto, Doble Punto, Bacon BBQ y Veggie Punto con una descripción breve y precios en pesos argentinos. El botón “Sumar” completa el primer producto vacío, agrega uno nuevo cuando corresponde y aumenta la cantidad si se repite la misma hamburguesa. La carga manual sigue disponible y el contrato de la API no cambió. Se agregó una prueba específica y el resultado final quedó en **16 tests del frontend aprobados**, además del build de producción correcto.

## 30. Fondo con patrón de comida - 03/12/2026

**Mi prompt de diseño:**

> Quiero que el fondo tenga un patrón parecido a la idea visual de los chats de WhatsApp, pero que sea propio de Punto Burger y no una copia. En vez de los íconos de chat, usá muchos emojis de comida como hamburguesas, papas, pizza, bebidas, tacos y panchos. Distribuilos de forma variada y repetida, con poca opacidad para que funcionen como textura y no dificulten la lectura. El patrón tiene que quedar detrás de todas las secciones, mantener la paleta rosa y roja y adaptarse también a pantallas chicas.

**Resultado:** creé un patrón SVG original y repetible con catorce emojis de comida en distintas posiciones y rotaciones. Se aplicó como una capa fija de baja opacidad sobre el fondo general, detrás del contenido y sin capturar clics. En celulares el patrón reduce su escala y opacidad para conservar la legibilidad.

## 31. Fotografías reales para la carta - 03/12/2026

**Mi prompt visual:**

> Quiero reemplazar los emojis de cada opción del menú por fotos realistas de las hamburguesas. Generá una imagen diferente para Clásica Punto, Doble Punto, Bacon BBQ y Veggie Punto, respetando los ingredientes de cada descripción. Necesito que parezcan parte de la misma sesión de producto: fondo crema cálido, luz suave, encuadre cercano, sin personas, logos, marcas de agua ni texto. Integralas arriba de cada tarjeta con el mismo recorte para que la carta siga ordenada y responsive. Conservá los emojis del patrón general del fondo porque ese diseño sí me gustó.

**Resultado:** generé cuatro fotografías originales y las guardé como recursos locales del frontend. Cada tarjeta usa su imagen correspondiente con proporción uniforme y `object-fit: cover`; los nombres, ingredientes, precios y botones permanecen accesibles y el fondo de emojis no se modificó.

## 32. Carta en formato carrusel - 03/12/2026

**Mi pedido de ajuste:**

> En vez de mostrar las hamburguesas como una cuadrícula, quiero que estén todas a lo largo en un carrusel horizontal para escoger. Así se recorre la carta hacia el costado y abajo queda más limpio y se puede visualizar mejor el detalle de lo que voy pidiendo. Mantené las fotos reales, los ingredientes, precios y botones. Hacé visible que se puede deslizar, usá scroll suave con ajuste por tarjeta y adaptalo a celular sin cambiar la lógica.

**Resultado:** la carta pasó a una única fila horizontal con desplazamiento, barra personalizada y `scroll-snap` para que cada hamburguesa se alinee al recorrerla. Las tarjetas muestran parte de la opción siguiente como indicación visual y en celular ocupan el 86 % del ancho, dejando el detalle del pedido claramente debajo.

## 33. Nuevo pedido a todo el ancho - 03/12/2026

**Mi corrección de distribución:**

> No quiero que la tarjeta de “Pedidos pendientes” quede al lado de “Nuevo pedido”. Bajala debajo y dejá al comienzo solamente “Nuevo pedido” ocupando todo el ancho. Aprovechá ese espacio para que el carrusel muestre varias hamburguesas a lo largo en escritorio, pero mantené el desplazamiento horizontal y la adaptación a celular.

**Resultado:** la grilla principal pasó a una sola columna: primero aparece “Nuevo pedido”, debajo “Pedidos pendientes” y al final el historial. Con el nuevo ancho, el carrusel muestra aproximadamente tres tarjetas en escritorio, dos en tablet y una con parte de la siguiente en celular.

## 34. Total visible al seleccionar varios productos - 03/12/2026

**Mi detección y pedido de corrección:**

> Detecté que cuando pongo más de un producto parece que no los suma. Revisá primero si la cantidad y los distintos productos realmente se agregan. Si el problema es que no se muestra el resultado, agregá debajo del detalle un resumen que indique cuántas unidades seleccioné y el total estimado en pesos. Tiene que actualizarse al sumar, repetir, editar o quitar productos. Aclaralo como estimado porque, para respetar la consigna, el total definitivo debe seguir calculándose y validándose en el backend. Agregá una prueba con productos repetidos y diferentes.

**Resultado:** la lógica ya acumulaba correctamente dos unidades de la misma hamburguesa y varios productos diferentes, pero no existía una devolución visual del importe. Se agregó un resumen reactivo con unidades seleccionadas y total estimado, una aclaración sobre el cálculo definitivo del servidor y una prueba con dos Clásicas más una Doble. La suite del frontend quedó en **17 tests aprobados**.
