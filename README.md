# Laboratorio: JavaScript Avanzado

Simulador de ocho avisos asincronicos implementado en tres estilos, para la
asignatura de JavaScript Avanzado (Universidad de San Buenaventura).

## Estructura

```
src/
  config.js          Definicion de los ocho avisos y umbrales
  notifier.js        Calculo de espera, creacion de registros y programacion
  logger.js          Salida por consola
  callbackRunner.js  Version 1: callbacks anidados
  promiseRunner.js   Version 2: promesas encadenadas
  asyncRunner.js     Version 3: async/await
  analytics.js       Clase NoticeAnalyzer: procesamiento funcional del log
  edgeCase.js        Caso limite: excepcion no capturada en la cadena
```

## Ejecucion

```bash
npm run callbacks
npm run promises
npm run async
npm run edge-case            
npm run edge-case -- catch   
```

Cada version imprime los avisos, el log completo y el analisis funcional.

## Modelo de datos

Cada aviso se registra como:

```js
{ id, kind, scheduledAt, firedAt, drift }
```

- `scheduledAt`: instante deseado, en ms desde el arranque.
- `firedAt`: instante medido en que el aviso ocurrio.
- `drift`: diferencia entre ambos.

La espera entregada a `setTimeout` no es `scheduledAt` sino el tiempo restante
para alcanzarlo, de modo que un instante ya vencido dispara el aviso de
inmediato.
