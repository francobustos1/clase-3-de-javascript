// 1️⃣ Seleccionar un elemento por su ID y cambiar su texto
const titulo = document.getElementById("titulo");
titulo.textContent = "Título cambiado con JavaScript";

// 2️⃣ Cambiar el color de fondo de un elemento al hacer clic en él
const caja1 = document.getElementById("caja1");
caja1.addEventListener("click", () => {
  caja1.style.backgroundColor = "#90EE90"; // verde claro
});

// 3️⃣ Seleccionar todos los elementos con una clase específica y cambiarles el texto
const cajas = document.getElementsByClassName("caja");
for (let i = 0; i < cajas.length; i++) {
  cajas[i].textContent = `Caja modificada ${i + 1}`;
}

// 4️⃣ Agregar una nueva clase a un elemento seleccionado
titulo.classList.add("resaltado");

// 5️⃣ Eliminar una clase existente de un elemento después de 3 segundos
setTimeout(() => {
  titulo.classList.remove("resaltado");
}, 3000);

// 6️⃣ Cambiar el contenido HTML de un div usando innerHTML
caja1.innerHTML = "<b>Contenido cambiado con innerHTML</b>";

// 7️⃣ Mostrar en la consola el texto de un párrafo seleccionado
const parrafo = document.getElementById("parrafo");
console.log("Texto del párrafo:", parrafo.textContent);

// 8️⃣ Usar querySelectorAll para seleccionar múltiples elementos y recorrerlos con un bucle
const todasLasCajas = document.querySelectorAll(".caja");
todasLasCajas.forEach((caja, index) => {
  console.log(`Caja ${index + 1}:`, caja.textContent);
});

// 9️⃣ Crear un botón que, al hacer clic, oculte un párrafo
const botonOcultar = document.getElementById("botonOcultar");
botonOcultar.addEventListener("click", () => {
  parrafo.classList.toggle("oculto");
});

// 🔟 Agregar un nuevo elemento HTML a un contenedor existente
const botonAgregar = document.getElementById("botonAgregar");
const contenedor = document.getElementById("contenedor");

botonAgregar.addEventListener("click", () => {
  const nuevoElemento = document.createElement("p");
  nuevoElemento.textContent = "Nuevo elemento agregado al contenedor.";
  contenedor.appendChild(nuevoElemento);
});