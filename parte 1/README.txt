# 📘 Proyecto: Manipulación del DOM con JavaScript (Parte 1)

Este proyecto es una introducción práctica a la manipulación del **DOM (Document Object Model)** utilizando **HTML, CSS y JavaScript**. Fue desarrollado para ser ejecutado en **Visual Studio Code** y permite practicar selecciones de elementos, eventos, clases dinámicas y creación de elementos.

---

## 📂 Estructura del Proyecto

```
/proyecto
│
├── index.html
├── style.css
└── script.js
```

---

## 🧾 Descripción de Archivos

### ✅ `index.html`

Contiene la estructura principal de la página. Incluye:

* Un título principal.
* Tres cajas interactivas.
* Un párrafo.
* Tres botones:

  * Cambiar fondo (usado con una caja)
  * Ocultar párrafo
  * Agregar nuevo elemento
* Un contenedor donde se agregan nuevos elementos dinámicamente.

---

### ✅ `script.js`

Contiene toda la lógica en JavaScript. Las funciones que realiza son:

1. Cambia el texto del título usando `getElementById`.
2. Cambia el color de fondo de una caja al hacer clic.
3. Modifica el texto de todas las cajas usando `getElementsByClassName`.
4. Agrega una clase al título.
5. Elimina la clase del título luego de 3 segundos.
6. Cambia el contenido HTML de una caja con `innerHTML`.
7. Muestra el texto de un párrafo por consola.
8. Recorre todas las cajas con `querySelectorAll`.
9. Oculta o muestra un párrafo con un botón.
10. Agrega nuevos elementos al contenedor dinámicamente.

---

### ✅ `style.css`

Define el diseño visual del proyecto:

* Fondo general de la página.
* Estilos para las cajas.
* Estilo especial para el título resaltado.
* Clase para ocultar elementos.
* Diseño interactivo de los botones.

---

## ▶️ Cómo Ejecutar el Proyecto

1. Abrir **Visual Studio Code**.
2. Colocar los tres archivos en una misma carpeta.
3. Abrir el archivo `index.html`.
4. Ejecutarlo con Live Server o directamente desde el navegador.

---

## 🎯 Objetivo del Proyecto

Aprender y practicar:

* Selección de elementos del DOM.
* Eventos con `addEventListener`.
* Clases dinámicas.
* Manipulación de estilos.
* Creación de elementos desde JavaScript.

---

## ✅ Estado del Proyecto

✔ Parte 1 completada correctamente.

---

## ✍️ Autor

Proyecto realizado con fines educativos para el aprendizaje de JavaScript.

---

💡 *Recomendación*: Puedes continuar este proyecto agregando validaciones, animaciones o incluso almacenamiento con `localStorage`.
