// mercadopago.js

document.addEventListener('DOMContentLoaded', function () {
  const pagarBtn = document.getElementById('pagar-btn');

  pagarBtn.addEventListener('click', function () {
    // Obtener el total desde localStorage
    const total = parseFloat(localStorage.getItem('totalPagar')) || 0;

    // Validar total
    if (total <= 0) {
      alert("El total a pagar no es válido o el carrito está vacío.");
      return;
    }

    // Crear la preferencia de pago en Mercado Pago
    fetch("https://api.mercadopago.com/checkout/preferences", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Producción: usa tu Access Token real
        "Authorization": "Bearer APP_USR-4471707306889568-080513-22b04385970b933e32d9a430821cc282-2009334716"
      },
      body: JSON.stringify({
        items: [{
          title: "Compra en MovileTeam",
          quantity: 1,
          unit_price: total
        }],
        back_urls: {
          success: "https://tudominio.com/confirmacion.html",
          failure: "https://tudominio.com/error.html"
        },
        auto_return: "approved"
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.init_point) {
        // Redirigir al link de pago de Mercado Pago
        window.location.href = data.init_point;
      } else {
        alert("No se pudo generar el enlace de pago.");
        console.error("Respuesta de la API:", data);
      }
    })
    .catch(err => {
      console.error("Error al crear preferencia de pago:", err);
      alert("Hubo un error al conectar con Mercado Pago.");
    });
  });
});

