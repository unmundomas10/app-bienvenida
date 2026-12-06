document.addEventListener("DOMContentLoaded", function () {
  const boton = document.getElementById("btnSaludo");
  const mensaje = document.getElementById("mensaje");

  boton.addEventListener("click", function () {
    const ahora = new Date();
    const fecha = ahora.toLocaleString("es-MX");
    mensaje.textContent = "¡Hola! Bienvenido/a a la app. Fecha y hora actual: " + fecha;
  });
});
