# Proyecto: Aplicación en consola

Este repositorio contiene ejercicios de JavaScript del módulo de Fundamentos de Programación. En particular hay un archivo `aplicacionConsola.js` que implementa una aplicación de consola con un menú interactivo y varias funciones de apoyo.

## Estructura

- `aplicacionConsola.js` - Programa principal con un menú que permite:
  - Operaciones matemáticas (sumar, restar, multiplicar, dividir)
  - Filtrar un arreglo de números mayores que un límite
  - Crear un objeto "usuario" y mostrar su descripción
  - Generar una tabla de multiplicar

- Otras carpetas contienen ejercicios adicionales del curso (calculadora, arreglos, etc.)

## Uso

El script `aplicacionConsola.js` está pensado para ejecutarse en un navegador web debido al uso de `prompt()` y `console.log()`. Para probarlo:

1. Abre un navegador moderno.
2. Crea un archivo HTML simple que importe `aplicacionConsola.js` y abre la consola del desarrollador.

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>App Consola</title>
</head>
<body>
  <script src="aplicacionConsola.js"></script>
</body>
</html>
```

> Alternativamente, modifica el script para usar un paquete de Node.js (ej. `readline-sync`) si deseas ejecutarlo desde la terminal.

## Mejoras sugeridas

- Validar entradas del usuario.
- Separar las funciones en módulos reutilizables.
- Convertir la interfaz de consola a Node.js o a un sitio web con HTML.
