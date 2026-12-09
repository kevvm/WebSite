# OM Diversos SV

Sitio web de **OM Diversos SV**, empresa salvadoreña del sector de la construcción con más de dos décadas de experiencia en ingeniería civil, mecánica y eléctrica.

🌐 **Sitio en línea:** [https://website-jsgy.onrender.com/](https://website-jsgy.onrender.com/)

---

## Secciones

- **Inicio**: imagen de ingeniería civil fija de fondo y presentación de la empresa.
- **¿Quiénes somos?**: historia y compromiso de la empresa.
- **Nuestros servicios**: Construcción, Electricidad, Mecánica (HVAC) y Logística.
- **Socios**: socio exclusivo de Yumi Steel.
- **Contáctanos**: formulario con nombre completo, correo electrónico y mensaje.
- **Pie de página**: teléfono, correo y ubicaciones (Casa Matriz y Sucursal).

## Diseño

- Estilo minimalista con tonos neutros (fondo `#D6C1A6`, pie de página `#081849`).
- Tipografías: *Cormorant Garamond* (títulos) y *Jost* (texto), desde Google Fonts.
- Transiciones suaves en el navbar, los enlaces, los botones y la aparición de cada sección.
- Diseño adaptable a escritorio, tablet y celular.
- Respeta la preferencia del sistema de reducir el movimiento.

## Tecnologías

- HTML y CSS puros.
- [AngularJS 1.8.3](https://angularjs.org/) (cargado desde CDN): genera la lista de servicios, valida el formulario de contacto y muestra el año del pie de página.
- JavaScript para el navbar y el menú móvil.

No necesita proceso de compilación.

## Estructura

```
WebSite/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos
├── js/
│   ├── app.js          # Aplicación AngularJS (servicios, formulario, animaciones)
│   └── main.js         # Navbar y menú móvil
└── img/
    ├── logo.webp               # Logo de OM Diversos
    ├── hero-ingenieria.webp    # Imagen de inicio
    └── yumi-steel.png          # Logo de Yumi Steel
```

## Ver en local

Abre `index.html` en el navegador, o levanta un servidor local:

```bash
python -m http.server 5500
```

y visita [http://localhost:5500](http://localhost:5500).

## Despliegue

El sitio está publicado en [Render](https://render.com) desde la rama `main` de este repositorio. Cada `push` a `main` actualiza la página automáticamente.

## Formulario de contacto

El formulario valida los datos, pero para recibir los mensajes por correo hay que conectarlo a un servicio como [Formspree](https://formspree.io): coloca la URL en `vm.endpoint` dentro de `js/app.js`.

## Contacto

- **Teléfono:** 2225 4944
- **Correo:** omdiversos@hotmail.com
- **Casa Matriz:** 35 Calle Oriente No. 301, Colonia La Rábida, San Salvador, El Salvador.
- **Sucursal:** Avenida Jerusalén #643, Colonia Escalón, San Salvador, El Salvador.

---

© 2026 OM Diversos SV · El Salvador
