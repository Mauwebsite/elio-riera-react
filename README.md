# Elio Riera — React + Tailwind CSS

Conversión a **React (JavaScript/JSX), Tailwind CSS 4 y Vite** de la web de Elio Riera. Incluye el diseño azul y dorado, fotografías y fuentes locales, visión, seis fotos ampliables, ocho logos de clientes y consultas por WhatsApp.

## Abrir en Visual Studio Code

1. Instale Node.js 22.12 o superior (recomendado: Node.js 24 LTS).
2. Extraiga el ZIP. Abra la carpeta `elio-riera-react` con **Archivo → Abrir carpeta**, o abra `elio-riera.code-workspace`.
3. Abra **Terminal → Nueva terminal** y ejecute:

```sh
npm install
npm run dev
```

Abra la dirección que muestra la terminal, normalmente `http://localhost:5173`.
No abra `index.html` directamente ni use Live Server: esta aplicación necesita Vite.

## Compilar y previsualizar

```sh
npm run build
npm run preview
```

La carpeta `dist/` contiene la versión compilada para hosting estático. Para instalaciones reproducibles con el archivo de bloqueo, use `npm ci`.

## Organización

- `src/App.jsx`: orden de las secciones.
- `src/components/`: componentes independientes: portada, especialidades, visión, galería, clientes, contacto, etc.
- `src/SiteContext.jsx`: estados y eventos React del menú, formulario, galería y diálogos; listeners y observadores con limpieza.
- `src/data.js`: fotos de la galería y número para el mensaje de consulta.
- `src/styles.css`: tema, fuentes, utilidades Tailwind con `@apply` y reglas específicas que preservan el diseño original.
- `public/assets/`: todas las imágenes, logos y fuentes.
- `vite.config.js`: plugins oficiales de React y Tailwind.
- `.vscode/`: extensiones recomendadas, formato y depuración.

Tailwind se compila localmente, sin CDN. Se usa su tema y capa de utilidades junto con `@apply`; el reset original se conserva para evitar cambios visuales. Puede añadir utilidades directamente a `className` en los componentes. La tipografía, degradados y detalles de composición conservan CSS específico.

## Editar contenidos

Edite el componente de la sección correspondiente. Los enlaces directos y los datos visibles de contacto se encuentran en los componentes; si cambia el teléfono, actualice también `WHATSAPP_NUMBER` en `src/data.js`. Las fotografías pueden reemplazarse en `public/assets/` conservando su nombre, o actualizando la ruta en JSX y `data.js`.

El formulario prepara un mensaje, no lo envía. El visitante lo revisa y confirma desde WhatsApp. No hay backend ni almacenamiento de datos. Los enlaces de Blog y Prensa abren el sitio original. «Equipo» lleva al perfil del abogado principal.

Este proyecto editable es una entrega local independiente. El sitio público existente no se sustituye al ejecutar ni compilar el proyecto.

Documentación: [React](https://react.dev/), [Tailwind con Vite](https://tailwindcss.com/docs/installation/using-vite), [Vite](https://vite.dev/guide/).
