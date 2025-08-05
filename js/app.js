// app.js

// Ruta del archivo JSON
const rutaProductos = 'productos.json';

// Elemento donde se cargarán los productos
const contenedor = document.getElementById('contenedor-productos');

// Contador del carrito
const contadorCarrito = document.getElementById('contador-carrito');

// Carrito desde localStorage o vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Cargar productos desde JSON
fetch(rutaProductos)
  .then(res => res.json())
  .then(productos => mostrarProductos(productos))
  .catch(error => console.error('Error al cargar los productos:', error));

// Mostrar los productos en pantalla
function mostrarProductos(productos) {
  productos.forEach(producto => {
    const div = document.createElement('div');
    div.classList.add('col-md-4');

    div.innerHTML = `
      <div class="card h-100">
        <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${producto.nombre}</h5>
          <p class="card-text">$${producto.precio.toLocaleString()}</p>
          <button class="btn btn-primary mt-auto" onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
        </div>
      </div>
    `;
    contenedor.appendChild(div);
  });

  actualizarContador();
}

// Agregar producto al carrito
function agregarAlCarrito(id) {
  const productoRepetido = carrito.find(prod => prod.id === id.toString());
  if (productoRepetido) {
    productoRepetido.cantidad++;
  } else {
    // Buscar producto del archivo JSON otra vez
    fetch(rutaProductos)
      .then(res => res.json())
      .then(productos => {
        const producto = productos.find(prod => prod.id === id.toString());
        if (producto) {
          carrito.push({ ...producto, cantidad: 1 });
          guardarCarrito();
          actualizarContador();
        }
      });
  }
}

// Guardar carrito en localStorage
function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Actualizar número en ícono de carrito
function actualizarContador() {
  const totalCantidad = carrito.reduce((acc, prod) => acc + prod.cantidad, 0);
  contadorCarrito.textContent = totalCantidad;
}

