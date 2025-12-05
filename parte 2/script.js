// 1️⃣ Botón que muestra mensaje en consola
document.getElementById("btnConsola").addEventListener("click", () => {
  console.log("¡Botón presionado!");
});

// 2️⃣ Campo de texto que cambia color al escribir
const campoColor = document.getElementById("campoColor");
campoColor.addEventListener("input", () => {
  campoColor.style.backgroundColor = campoColor.value ? "#c8f7c5" : "";
});

// 3️⃣ Contador
let contador = 0;
document.getElementById("btnContador").addEventListener("click", () => {
  contador++;
  document.getElementById("contador").textContent = contador;
});

// 4️⃣ Formulario que muestra error si campo vacío
document.getElementById("formularioVacio").addEventListener("submit", (e) => {
  e.preventDefault();
  const campo = document.getElementById("campoObligatorio");
  if (campo.value.trim() === "") {
    alert("Error: El campo no puede estar vacío.");
  } else {
    alert("Formulario enviado correctamente.");
  }
});

// 5️⃣ Elemento que cambia posición al pasar el ratón
const mover = document.getElementById("mover");
mover.addEventListener("mouseover", () => {
  mover.style.transform = "translateX(50px)";
});
mover.addEventListener("mouseout", () => {
  mover.style.transform = "translateX(0)";
});

// 6️⃣ Detectar tecla presionada
document.addEventListener("keydown", (e) => {
  console.log("Tecla presionada:", e.key);
});

// 7️⃣ Botón toggle
const btnToggle = document.getElementById("btnToggle");
const toggleElemento = document.getElementById("toggleElemento");
btnToggle.addEventListener("click", () => {
  toggleElemento.style.display =
    toggleElemento.style.display === "none" ? "block" : "none";
});

// 8️⃣ Dropdown que actualiza un párrafo
const selector = document.getElementById("selector");
const textoSeleccion = document.getElementById("textoSeleccion");
selector.addEventListener("change", () => {
  textoSeleccion.textContent =
    selector.value || "Tu selección aparecerá aquí.";
});

// 9️⃣ Formulario con validación de email
document.getElementById("formEmail").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) {
    alert("Por favor ingresa un correo electrónico válido.");
  } else {
    alert("Correo válido. ¡Formulario enviado!");
  }
});

// 🔟 Botón que cambia su texto
const btnCambiarTexto = document.getElementById("btnCambiarTexto");
btnCambiarTexto.addEventListener("click", () => {
  btnCambiarTexto.textContent = "¡Texto cambiado!";
});