// carrito.js

// Elementos del DOM
const carritoBody = document.getElementById('carrito-body');
const totalCarrito = document.getElementById('total-carrito');
const vaciarBtn = document.getElementById('vaciar-carrito');

// Obtener carrito del localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Mostrar productos del carrito en la tabla
function mostrarCarrito() {
  carritoBody.innerHTML = '';
  let total = 0;

  carrito.forEach(producto => {
    const subtotal = producto.precio * producto.cantidad;
    total += subtotal;

    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td><img src="${producto.imagen}" alt="${producto.nombre}" width="60" height="60"></td>
      <td>${producto.nombre}</td>
      <td>$${producto.precio.toLocaleString()}</td>
      <td>${producto.cantidad}</td>
      <td>$${subtotal.toLocaleString()}</td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="eliminarProducto(${producto.id})">Eliminar</button>
      </td>
    `;
    carritoBody.appendChild(fila);
  });

  totalCarrito.textContent = total.toLocaleString();

  // Guardar el total en localStorage para usarlo en mercadopago.js
  localStorage.setItem('totalPagar', total);
}

// Eliminar un producto por ID
function eliminarProducto(id) {
  carrito = carrito.filter(producto => producto.id !== id);
  guardarYActualizar();
}

// Vaciar el carrito completo
vaciarBtn.addEventListener('click', () => {
  carrito = [];
  guardarYActualizar();
});

// Guardar cambios y actualizar vista
function guardarYActualizar() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
}

// Inicializar al cargar la página
mostrarCarrito();

