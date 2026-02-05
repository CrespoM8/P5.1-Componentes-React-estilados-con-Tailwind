# 🎨 CrespiProject Design System

Este proyecto implementa un sistema de diseño utilizando **React + TypeScript + Tailwind CSS**, siguiendo los requisitos de la Práctica 5.1.
````markdown
# 🎨 CrespiProject Design System

En este proyecto he implementado un sistema de diseño con **React + TypeScript + Tailwind CSS**, siguiendo los requisitos de la Práctica 5.1.

## 🎯 Objetivo
Mi objetivo fue transformar un diseño conceptual en una implementación técnica modular, escalable y reutilizable, creando componentes que pueda volver a usar en futuros proyectos.

---

## 🎨 Decisiones de diseño que tomé

### 1. Paleta de colores
He sustituido la paleta azul original por una combinación más moderna basada en **Violeta y Zinc**:

- **Primary (Violet)**: `#7c3aed` (Violet-600)
  - Lo uso como color principal de marca, en botones primarios y estados de foco.
  - Busca transmitir creatividad y modernidad.
- **Secondary (Zinc)**: `#52525b` (Zinc-600)
  - Lo empleo para textos, bordes y elementos secundarios para aportar sobriedad.
- **Danger (Red)**: `#ef4444` (Red-500)
  - Mantengo este color para acciones destructivas o errores.
- **Background**: `#f8fafc` (Slate-50) como fondo de la aplicación.
- **Surface**: `#ffffff` (White) para tarjetas y contenedores.

### 2. Tipografía
Elegí una combinación de fuentes para reforzar la jerarquía visual:
- **Títulos (Display)**: `Poppins` (Google Fonts), por su estética geométrica y moderna.
- **Cuerpo (Body)**: `Inter` (Google Fonts), por su legibilidad en interfaces.

### 3. Logo
- El nombre de marca que uso es **"CrespiProject"**.
- En vez de una letra genérica, opté por un icono tipo emoji para darle personalidad.

---

## 🛠️ Configuración de Tailwind CSS
Personalicé `tailwind.config.js` para reflejar los tokens de diseño (colores y fuentes). Aquí muestro un extracto representativo:

```javascript
/* tailwind.config.js */
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7c3aed', // Violet 600
          hover: '#6d28d9',
          focus: '#5b21b6',
          disabled: '#c4b5fd',
        },
        secondary: {
          DEFAULT: '#52525b', // Zinc 600
        },
        danger: {
          DEFAULT: '#ef4444', // Red 500
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
}
```

---

## 🏗️ Implementación de componentes
He colocado los componentes en `src/components/` y procuré que siguieran buenas prácticas de diseño y reutilización:

### 1. `Button`
- **Variantes**: Implementé variantes (`primary`, `secondary`, `danger`, `ghost`) para cambiar estilos sin añadir lógica innecesaria.
- **Props**: Extiende `ButtonHTMLAttributes` para aceptar eventos nativos (`onClick`, `disabled`, etc.).

### 2. `Input`
- **Feedback visual**: Implementé estados de error que cambian el borde y muestran mensajes de ayuda.
- **Accesibilidad**: Asocio `label` y `id` correctamente para mejorar la experiencia con lectores de pantalla.

### 3. `Card`
- **Composición**: Uso `children` para permitir composición flexible.
- **Opcionalidad**: El `header` y `footer` son opcionales si no se necesitan.

### 4. `Navbar`
- **Responsive**: Añadí un menú hamburguesa para móviles con estado local (`useState`).
- **Branding**: Integro el logo de forma consistente en todas las vistas.

---

## 🚀 Cómo ejecutar el proyecto

1. Instalo las dependencias:
```bash
npm install
```
2. Inicio el servidor de desarrollo:
```bash
npm run dev
```

## 🎨 Recursos de diseño

- **Figma Project**: [Ver proyecto en Figma](https://www.figma.com/design/mtiDfVyfVyVGYNlqMnlRHa/componentes?node-id=0-1&t=ORPv0k7SmRZYyIG1-1)

````
 - **Figma Project**: [Ver proyecto en Figma](https://www.figma.com/design/mtiDfVyfVyVGYNlqMnlRHa/componentes?node-id=0-1&t=ORPv0k7SmRZYyIG1-1)

---

## **Estructura del proyecto**

Aquí explico brevemente para la presentación qué hace cada archivo/carpeta más relevante:

- `package.json`: gestiona dependencias y scripts (`npm install`, `npm run dev`, `npm run build`).
- `vite.config.ts`: configuración de Vite para el bundle y el plugin de React.
- `tailwind.config.js`: tokens de diseño (colores, fuentes, sombras) y las rutas donde Tailwind aplica estilos.
- `postcss.config.js`: configuración de PostCSS usada por Tailwind/autoprefixer.
- `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json`: configuración del compilador TypeScript.
- `index.html`: HTML principal que contiene el `div#root` donde React monta la app.
- `src/main.tsx`: punto de entrada que monta `App` en el DOM.
- `src/App.tsx`: componente raíz que muestra la demo de los componentes.
- `src/index.css` y `src/App.css`: estilos globales; `index.css` incluye las directivas de Tailwind.
- `src/components/`: componentes reutilizables:
  - `Button.tsx`: botones con variantes y tamaños.
  - `Input.tsx`: campos de formulario con validación visual y accesibilidad mínima.
  - `Card.tsx`: contenedor reutilizable con header/footer opcionales.
  - `Navbar.tsx`: barra de navegación responsive con menú móvil.
- `src/assets/`: imágenes y recursos (p. ej. `emoji.png`).
- `public/`: archivos estáticos servidos tal cual.

Resumen:
Este proyecto es un sistema de diseño construido con React + TypeScript + Tailwind. En `src/components/` tengo los componentes reutilizables (Button, Input, Card, Navbar) y `tailwind.config.js` centraliza los tokens de diseño. Para desarrollo uso Vite: `npm run dev`.

````
