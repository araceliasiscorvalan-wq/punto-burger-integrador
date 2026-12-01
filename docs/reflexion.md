# Reflexión final

Elegí la opción C porque me pareció la más completa y con más posibilidades de destacar.  
Yo decidí mantener el alcance simple: pedidos, estados, pendientes y listado general.  
También decidí que el total enviado por el cliente se ignorara y se calculara siempre en el backend.  
Claude me ayudó a convertir la idea inicial en un plan con historias, capas, endpoints y tests.  
Yo revisé ese plan contra la consigna y pedí agregar deploy, seguridad, evidencias y documentación.  
Una decisión técnica importante fue trabajar los precios internamente como centavos enteros.  
Así evité errores de punto flotante al calcular el total de un pedido.  
Encontré que una primera versión tenía un estado extra llamado cancelado que la consigna no pedía.  
También decía en_preparacion en vez de en preparación, por eso lo corregí antes de seguir.  
El problema más importante apareció en la prueba de dos avances simultáneos.  
La primera solución permitía que las dos solicitudes avanzaran y el pedido podía saltear un estado.  
Lo detecté porque escribimos una prueba específica de concurrencia y esa prueba falló.  
La solución final usa el estado que ve el cliente y MongoDB actualiza sólo si todavía coincide.  
También detecté un mensaje técnico Unexpected token cuando el frontend recibía HTML en lugar de JSON.  
Agregué una prueba para reproducirlo y después cambié el mensaje por uno entendible para el usuario.  
El prompt que mejor funcionó fue el que pidió avanzar historia por historia con tests primero.  
Funcionó bien porque definía el alcance, el resultado esperado y cuándo detenerse para revisar.  
Si empezara de nuevo, prepararía desde el principio una matriz con cada requisito y su evidencia.  
También guardaría las capturas y haría los commits al terminar cada historia, no al final.  
Este proceso me ayudó a entender que usar IA también significa cuestionar, probar y corregir lo generado.
