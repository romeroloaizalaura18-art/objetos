// Ejercicio 1: Libro

function Libro(titulo, autor) {
  this.titulo = titulo;
  this.autor = autor;
  this.prestado = false;

  this.prestar = function() {
    if (this.prestado === false) {
      this.prestado = true;
      alert("El libro está disponible y ha sido prestado.");
    } else {
      alert("Error: el libro ya está prestado.");
    }
  };
}

const libros = [
  new Libro("Cien años de soledad", "Gabriel García Márquez"),
  new Libro("El principito", "Antoine de Saint-Exupéry"),
  new Libro("Don Quijote", "Miguel de Cervantes")
];

const nombreLibro = prompt("Escribe el nombre del libro:");

let libroEncontrado = null;

for (let i = 0; i < libros.length; i++) {
  if (libros[i].titulo === nombreLibro) {
    libroEncontrado = libros[i];
  }
}

if (libroEncontrado !== null) {
  libroEncontrado.prestar();
} else {
  alert("Ese libro no está registrado.");
}

// Ejercicio 2: Lista de Compras

function ListaCompras() {
  this.productos = [];

  this.agregar = function(producto) {
    this.productos.push(producto);
  };

  this.mostrar = function() {
    for (let i = 0; i < this.productos.length; i++) {
      console.log((i + 1) + ". " + this.productos[i]);
    }
  };
}

const lista = new ListaCompras();

const producto1 = prompt("Escribe el primer producto:");
const producto2 = prompt("Escribe el segundo producto:");
const producto3 = prompt("Escribe el tercer producto:");

lista.agregar(producto1);
lista.agregar(producto2);
lista.agregar(producto3);

lista.mostrar();

// Ejercicio 3: Reproductor de Música

function Reproductor() {
  this.estado = "detenido";

  this.play = function() {
    if (this.estado === "detenido" || this.estado === "pausado") {
      this.estado = "reproduciendo";
      alert("Reproduciendo música...");
    } else {
      alert("Ya se está reproduciendo música.");
    }
  };

  this.pausar = function() {
    if (this.estado === "reproduciendo") {
      this.estado = "pausado";
      alert("Música pausada.");
    } else {
      alert("No hay música reproduciéndose.");
    }
  };

  this.detener = function() {
    this.estado = "detenido";
    alert("Música detenida.");
  };
}

const reproductor = new Reproductor();

const accion = prompt("Escribe una opción: play, pausar o detener");

if (accion === "play") {
  reproductor.play();
} else if (accion === "pausar") {
  reproductor.pausar();
} else if (accion === "detener") {
  reproductor.detener();
} else {
  alert("Opción no válida.");
}

// Ejercicio 4: Carrito de Compras con Descuentos

function Carrito() {
  this.productos = [];
  this.total = 0;

  this.agregarProducto = function(nombre, precio) {
    this.productos.push({ nombre: nombre, precio: precio });
    this.total = this.total + precio;
  };

  this.calcularDescuento = function() {
    if (this.total > 100) {
      alert("Total con 10% de descuento: " + (this.total * 0.90));
    } else if (this.total > 50 && this.total <= 100) {
      alert("Total con 5% de descuento: " + (this.total * 0.95));
    } else {
      alert("Total sin descuento: " + this.total);
    }
  };
}

const carrito = new Carrito();

const nombreProducto1 = prompt("Escribe el nombre del producto:");
const precioProducto1 = Number(prompt("Escribe el precio del producto:"));

carrito.agregarProducto(nombreProducto1, precioProducto1);
carrito.calcularDescuento();