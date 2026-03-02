// ===============================
// Proyecto: Aplicación en consola
// Menú interactivo con funciones
// ===============================

// Funciones matemáticas
function sumar(a, b) { return a + b; }
function restar(a, b) { return a - b; }
function multiplicar(a, b) { return a * b; }
function dividir(a, b) { return b !== 0 ? a / b : "Error: No se puede dividir por cero"; }

// Función para filtrar números mayores que un límite
function filtrarMayoresQue(arr, limite) {
  return arr.filter(num => num > limite);
}

// Función para crear un objeto usuario
function crearUsuario(nombre, edad, ciudad) {
  return {
    nombre,
    edad,
    ciudad,
    descripcion: function() {
      return `${this.nombre} tiene ${this.edad} años y vive en ${this.ciudad}.`;
    }
  };
}

// Función para tabla de multiplicar
function tablaMultiplicar(numero) {
  let resultado = [];
  for (let i = 1; i <= 10; i++) {
    resultado.push(`${numero} x ${i} = ${numero * i}`);
  }
  return resultado;
}

// ===============================
// Menú interactivo
// ===============================

function mostrarMenu() {
  let opcion = prompt(
    "Seleccione una opción:\n" +
    "1. Operaciones matemáticas\n" +
    "2. Filtrar números mayores que un límite\n" +
    "3. Crear usuario\n" +
    "4. Tabla de multiplicar\n" +
    "5. Salir"
  );

  switch(opcion) {
    case "1":
      let num1 = Number(prompt("Ingrese el primer número:"));
      let num2 = Number(prompt("Ingrese el segundo número:"));
      let operacion = prompt("Ingrese la operación (sumar, restar, multiplicar, dividir):");
      console.log("Resultado:", calcularOperacion(operacion, num1, num2));
      break;

    case "2":
      let numeros = [10, 25, 30, 5, 15, 40];
      let limite = Number(prompt("Ingrese el límite:"));
      console.log("Números mayores que", limite, ":", filtrarMayoresQue(numeros, limite));
      break;

    case "3":
      let nombre = prompt("Ingrese el nombre:");
      let edad = Number(prompt("Ingrese la edad:"));
      let ciudad = prompt("Ingrese la ciudad:");
      let usuario = crearUsuario(nombre, edad, ciudad);
      console.log(usuario.descripcion());
      break;

    case "4":
      let numero = Number(prompt("Ingrese un número:"));
      console.log("Tabla de multiplicar del", numero);
      console.log(tablaMultiplicar(numero).join("\n"));
      break;

    case "5":
      console.log("¡Gracias por usar la aplicación!");
      return;

    default:
      console.log("Opción no válida.");
  }

  // Repetir menú hasta que el usuario elija salir
  mostrarMenu();
}

// Función auxiliar para operaciones matemáticas
function calcularOperacion(operacion, a, b) {
  switch(operacion) {
    case "sumar": return sumar(a, b);
    case "restar": return restar(a, b);
    case "multiplicar": return multiplicar(a, b);
    case "dividir": return dividir(a, b);
    default: return "Operación no válida";
  }
}

// Iniciar programa
mostrarMenu();
