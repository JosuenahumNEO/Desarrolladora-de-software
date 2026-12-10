/**
 * Conversaciones de demostración.
 * TODO(backend): reemplazar por endpoints de chat cuando existan las tablas.
 */
export const CONVERSACIONES = [
  {
    id: '1',
    nombre: 'Nahúm',
    rol: 'Desarrollador',
    hora: '16:42',
    noLeidos: 1,
    mensajes: [
      { id: 'a', de: 'dev', texto: 'Buenas tardes, Carlos. Vimos tu solicitud de interés de software: es una base de datos.', hora: '16:40' },
      { id: 'b', de: 'dev', texto: '¿Podrías contarnos cuántos usuarios la usarían al mismo tiempo?', hora: '16:42' },
    ],
  },
  {
    id: '2',
    nombre: 'Oyoque',
    rol: 'Desarrollador',
    hora: 'Ayer',
    noLeidos: 0,
    mensajes: [
      { id: 'a', de: 'yo', texto: '¿Podemos ver el costo del sistema de inmuebles?', hora: '11:05' },
      { id: 'b', de: 'dev', texto: 'Claro, podemos cotizar el sistema en una reunión virtual. ¿Qué te parece el 9/11?', hora: '11:20' },
    ],
  },
];
