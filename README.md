# ZEXIO · salas públicas y privadas

Servicio independiente de salas de hasta seis participantes. Ejecuta la simulación del servidor a 30 Hz. Requiere Node 22 o 24. Instala con `npm ci --omit=dev --ignore-scripts` y arranca con `npm start`. Atiende en `PORT` o 10000. El proveedor termina TLS en producción.

`GET /healthz` comprueba disponibilidad. WebSocket y peticiones JSON comparten `/v1`. El directorio solo incluye salas públicas abiertas con el anfitrión presente. La lista muestra un identificador temporal y no expone códigos de equipo ni de invitación. El código de invitación se comparte en privado. La reconexión también exige un token temporal que rota al volver. Todo el estado se mantiene en memoria de una sola instancia. Reiniciar borra salas y chat. Tras 60 segundos de desconexión se libera la plaza. Hay límites de frecuencia, salas, tráfico y duración de sesión.

El anfitrión permite texto libre, solo mensajes rápidos o ningún chat de sala. El canal global requiere activación voluntaria y es visible entre salas. La voz se retransmite solo a participantes que la han habilitado en la misma partida, según el alcance elegido o a todo el equipo. No se guarda audio. El servidor recibe y procesa las comunicaciones. No hay cifrado de extremo a extremo. No compartas información personal.

## Copias locales

Define una clave aleatoria de 32 bytes en formato hexadecimal como `ZEXIO_SAVE_KEY` en la configuración privada del proveedor. Conserva su valor a través de los despliegues. Sin esa variable solo se pueden abrir copias hasta que se reinicie el proceso de prueba. La copia replicada del mundo se comprime y cifra con AES-256-GCM. No contiene chat, audio, identificadores de reconexión, códigos privados ni nombres. La política de copia determina qué participantes pueden abrir su última réplica y obtener un código nuevo. Cada dispositivo recupera su personaje mediante un identificador local aleatorio, sin cuentas.

## 0.4.1
El cliente anuncia sync=2 al abrir o recuperar su conexión. El servidor envía solo campos modificados para compañeros, infectados y vehículos mediante máscaras por entidad. Los clientes anteriores conservan la representación inicial del protocolo. El estado listo es informativo. Compartir requiere una unidad disponible y otra persona activa a menos de 3,2 m con paso despejado. El servidor valida la entrega y los muros de la base atenúan la voz.

## 0.4.6 · beta 2

Los clientes actuales envían media=2, sync=2 y arena=1. Las salas del modo Infección y los mapas con reglas avanzadas no se ofrecen a clientes sin soporte. La autoridad de sala calcula bandos, conversión, aparición de la manada, órdenes, recogida de armas, contacto del remate y tiempo de reaparición. El dispositivo dibuja su cámara y elige sus efectos locales. El cliente no envía coordenadas de construcción. Solo se admite el número del plano, el alcance discreto y el giro. El servidor calcula las piezas y valida todo el coste antes de modificar el mundo. Las visitas sin permiso de construcción no pueden colocar planos.

El registro de retiradas usa `ZX_WORLD_REGISTRY`, una clave aleatoria de 32 bytes en hexadecimal compartida entre el servicio y el Worker de Comunidad. Se consulta al reactivar un respaldo y se escribe solo si la persona propietaria lo borra. Conserva un identificador HMAC y la fecha. Si la comprobación deja de responder, se puede seguir jugando en la sala abierta y creando partidas nuevas. Las restauraciones y eliminaciones se reintentan al recuperar el servicio. Sin clave, un servidor local de pruebas solo recuerda retiradas mientras dura el proceso. Conserva las dos claves en los almacenes privados del proveedor.
