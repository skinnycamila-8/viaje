// ---------- Cuenta regresiva ----------
const fechaViaje = new Date(2027, 8, 9, 10, 35); // 9 sept 2027, 10:35

function actualizarCuenta() {
  const diff = fechaViaje - new Date();
  if (diff <= 0) {
    document.getElementById("cuenta").innerHTML = "<p>¡Hoy es el día! ✈️</p>";
    return;
  }
  document.getElementById("dias").textContent = Math.floor(diff / 86400000);
  document.getElementById("horas").textContent = Math.floor((diff / 3600000) % 24);
  document.getElementById("minutos").textContent = Math.floor((diff / 60000) % 60);
  document.getElementById("segundos").textContent = Math.floor((diff / 1000) % 60);
}
actualizarCuenta();
setInterval(actualizarCuenta, 1000);

// ---------- Pestañas del itinerario ----------
const nombresDias = ["Jue 9", "Vie 10", "Sáb 11", "Dom 12", "Lun 13"];
const contenedorTabs = document.getElementById("tabs");

nombresDias.forEach((nombre, i) => {
  const boton = document.createElement("button");
  boton.textContent = nombre;
  if (i === 0) boton.classList.add("activo");
  boton.addEventListener("click", () => mostrarDia(i));
  contenedorTabs.appendChild(boton);
});

function mostrarDia(indice) {
  document.querySelectorAll("#itinerario .dia").forEach((d, i) => {
    d.classList.toggle("activo", i === indice);
  });
  document.querySelectorAll("#tabs button").forEach((b, i) => {
    b.classList.toggle("activo", i === indice);
  });
}

// ---------- Costos ----------
const inputsCosto = document.querySelectorAll(".costo");

function formatear(n) {
  return "$" + n.toLocaleString("es-MX");
}

function calcularTotal() {
  let total = 0;
  inputsCosto.forEach((input) => {
    total += Number(input.value) || 0;
  });
  document.getElementById("total").textContent = formatear(total);
  document.getElementById("sobra").textContent = formatear(20000 - total);
}

inputsCosto.forEach((input) => input.addEventListener("input", calcularTotal));
calcularTotal();

// ---------- Selector de Airbnb ----------
document.getElementById("selector-airbnb").addEventListener("change", (e) => {
  document.getElementById("costo-hospedaje").value = e.target.value;
  calcularTotal();
});