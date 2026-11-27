# 🎲 Meeple Store

**Meeple Store** es un sitio web de e-commerce de juegos de mesa, desarrollado como proyecto final del curso de Front End de Talento Tech.

El proyecto consiste en una tienda online que permite explorar un catálogo de juegos, agregar productos a un carrito de compras, modificar cantidades y simular la finalización de un pedido.

Fue desarrollado con HTML5, CSS3 y JavaScript, aplicando conceptos de diseño responsive, manipulación del DOM, consumo de APIs REST y almacenamiento local.

## 🌐 Demo

**Sitio web:** https://ezequielreynoso.github.io/meeple-store/

**Repositorio:** https://github.com/ezequielreynoso/meeple-store

## ✨ Funcionalidades

### Inicio
- Presentación de la tienda y sus productos destacados.
- Visualización dinámica de productos.
- Sección de reseñas de clientes utilizando CSS Grid.
- Formulario de newsletter de demostración.

### Tienda
- Catálogo de juegos de mesa con imágenes, descripciones, categorías y precios.
- Obtención de productos desde una API REST creada en MockAPI.
- Renderizado dinámico de tarjetas mediante JavaScript.
- Catálogo local de respaldo cuando falla la consulta a la API.
- Botones para agregar productos al carrito.

### Carrito de compras
- Incorporación de productos al carrito.
- Contador de productos en la navegación.
- Incremento y disminución de cantidades.
- Eliminación de productos.
- Cálculo automático de subtotales y total.
- Persistencia de datos mediante `localStorage`.
- Mensaje cuando el carrito está vacío.
- Simulación de finalización de compra con confirmación y vaciado del carrito.

### Contacto
- Formulario de contacto integrado con Formspree.
- Validación de nombre, correo electrónico y mensaje mediante JavaScript.
- Mensajes personalizados de error.
- Información de contacto y mapa de ubicación integrado con Google Maps.

## 🛠️ Tecnologías utilizadas

- **HTML5:** estructura semántica y organización de las páginas.
- **CSS3:** estilos y diseño visual.
- **Flexbox:** distribución de tarjetas, navegación y secciones.
- **CSS Grid:** organización de las reseñas.
- **Media Queries:** adaptación a dispositivos móviles.
- **JavaScript (ES6+):** interactividad, eventos y manipulación del DOM.
- **Fetch API:** solicitudes HTTP para obtener productos.
- **MockAPI:** servicio REST para almacenar y consultar el catálogo.
- **LocalStorage:** persistencia de los productos del carrito.
- **Formspree:** recepción de mensajes del formulario de contacto.
- **Google Maps:** mapa de ubicación integrado.
- **Google Fonts:** tipografía Poppins.

## 📁 Estructura del proyecto

```text
meeple-store/
├── index.html
├── tienda.html
├── contacto.html
├── carrito.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   ├── productos.js
│   ├── script.js
│   ├── carrito.js
│   └── contacto.js
├── img/
│   ├── hero/
│   └── productos/
└── .github/
    └── workflows/
        └── static.yml
```

## ⚙️ Funcionamiento

### Carga de productos

El catálogo se obtiene mediante una solicitud `fetch()` a MockAPI. Los productos recibidos se muestran dinámicamente en la página de inicio y en la tienda.

Si la API no responde correctamente, se utiliza el arreglo local definido en `productos.js`.

### Carrito de compras

Al agregar un producto, JavaScript comprueba si ya existe en el carrito. Si existe, incrementa su cantidad; de lo contrario, lo incorpora como un nuevo elemento.

Los productos se almacenan en `localStorage`, por lo que permanecen guardados después de actualizar la página o cerrar el navegador.

El usuario puede modificar cantidades, eliminar productos y visualizar el total actualizado.

### Finalización de compra

El botón de finalizar compra muestra un cuadro de confirmación. Si el usuario acepta, se vacía el carrito y se presenta un mensaje de éxito.

**No se realizan pagos ni pedidos reales.**

## 📱 Diseño responsive

El sitio utiliza Flexbox, CSS Grid y Media Queries para adaptar sus contenidos a distintos tamaños de pantalla.

Las tarjetas de productos, las reseñas, el formulario y el carrito cuentan con estilos específicos para dispositivos móviles.

## 🔎 SEO

Se incorporaron títulos de página y meta descriptions diferenciadas para Inicio, Tienda, Contacto y Carrito.

Además, el proyecto utiliza elementos HTML semánticos y atributos alternativos en las imágenes de productos.

## 📌 Alcance del proyecto

Meeple Store es una aplicación educativa desarrollada con fines de aprendizaje.

El catálogo se consulta desde un servicio de prueba, las compras son simuladas y el newsletter es demostrativo. El formulario de contacto utiliza Formspree para el envío de mensajes.

No se procesan pagos reales ni existe un sistema de gestión de pedidos.

## 👨‍💻 Autor

**Ezequiel Reynoso**

Proyecto final de Front End — Talento Tech.

GitHub: https://github.com/ezequielreynoso
