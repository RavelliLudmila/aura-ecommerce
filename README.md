# 🛍️ Aura - Tienda de Ropa Deportiva

<div align="center">
  <img src="front/public/img/LogoLight.svg" alt="Logo Aura" width="120" height="120" />
  
  *Descubrí la elegancia deportiva que empodera tu día a día*
</div>

## 📋 Descripción

**Aura** es una moderna tienda online de ropa deportiva femenina desarrollada con **Next.js 15** y **React 19**. El sitio ofrece una experiencia de compra completa con diseño elegante, navegación intuitiva y funcionalidades avanzadas para la gestión de productos y pedidos.

La plataforma está diseñada para empoderar a las mujeres a través de la moda deportiva, combinando funcionalidad, estilo y comodidad en cada prenda.

## ✨ Características Principales

### 🎨 Diseño y Experiencia de Usuario

-   **Diseño Responsivo**: Optimizado para dispositivos móviles, tablets y desktop
-   **Modo Oscuro/Claro**: Tema dinámico que se adapta a las preferencias del usuario
-   **Interfaz Moderna**: Diseño minimalista con gradientes y transiciones suaves
-   **Tipografía Elegante**: Combinación de fuentes serif y sans-serif para una experiencia visual premium

### 🛒 Funcionalidades de E-commerce

-   **Catálogo de Productos**: Visualización organizada por categorías
-   **Filtros por Categoría**: Navegación sencilla entre diferentes tipos de prendas
-   **Búsqueda de Productos**: Sistema de búsqueda por nombre de producto
-   **Carrito de Compras**: Gestión completa del carrito con persistencia local
-   **Sistema de Pedidos**: Procesamiento completo de órdenes de compra

### 🔐 Gestión de Usuarios

-   **Registro de Usuarios**: Sistema completo de creación de cuentas
-   **Autenticación**: Login seguro con validación de credenciales
-   **Dashboard Personal**: Panel de usuario para gestión de perfil y pedidos
-   **Protección de Rutas**: Acceso controlado a funcionalidades según el estado de autenticación

### 📱 Páginas y Secciones

-   **Landing Page**: Página de bienvenida con presentación de la marca
-   **Catálogo de Productos**: Vista completa de todos los productos disponibles
-   **Detalles de Producto**: Información detallada de cada prenda
-   **Carrito de Compras**: Gestión y revisión de productos seleccionados
-   **Perfil de Usuario**: Dashboard personalizado del usuario
-   **Páginas Informativas**: Sobre Nosotras, Términos y Condiciones, Contacto

## 🛠️ Tecnologías Utilizadas

### Frontend Core

-   **Next.js 15** - Framework de React con SSR y routing
-   **React 19** - Librería de UI con los últimos features
-   **TypeScript** - Tipado estático para mayor robustez

### Styling y UI

-   **Tailwind CSS 3.4** - Framework de CSS utility-first
-   **Tailwind Plugins**:
    -   `@tailwindcss/forms` - Estilos para formularios
    -   `@tailwindcss/typography` - Tipografía mejorada
    -   `@tailwindcss/aspect-ratio` - Control de proporciones

### Funcionalidades Adicionales

-   **next-themes** - Gestión de temas (modo oscuro/claro)
-   **Formik** - Manejo avanzado de formularios
-   **SweetAlert2** - Alertas y modales elegantes
-   **js-cookie** - Gestión de cookies del navegador

### Herramientas de Desarrollo

-   **ESLint** - Linting y calidad de código
-   **PostCSS** - Procesamiento de CSS
-   **Autoprefixer** - Prefijos CSS automáticos

## 📦 Categorías de Productos

La tienda maneja **7 categorías principales** de ropa deportiva:

1. **👕 Tops Deportivos** - Tops y bras deportivos de diferentes estilos
2. **👔 Remeras** - Remeras deportivas y casuales
3. **🧥 Buzos y Camperas** - Abrigos deportivos y urbanos
4. **🩳 Shorts** - Shorts deportivos y polleras
5. **👖 Calzas** - Calzas deportivas de diferentes estilos
6. **👕 Conjuntos** - Sets coordinados de prendas
7. **🏃‍♀️ Joggings** - Pantalones deportivos y de entrenamiento

## 🚀 Funcionalidades Destacadas

### Sistema de Carrito Inteligente

-   Carrito personalizado por usuario (persistencia local)
-   Validación de stock en tiempo real
-   Prevención de productos duplicados
-   Cálculo automático de totales

### Gestión de Estado

-   Context API para autenticación global
-   Estados locales optimizados con hooks
-   Manejo de errores y validaciones

### Validaciones y Seguridad

-   Validación de formularios con Formik
-   Protección de rutas sensibles
-   Manejo seguro de tokens de autenticación
-   Validación de datos en frontend

### Experiencia de Usuario

-   Notificaciones interactivas con SweetAlert2
-   Estados de carga y feedback visual
-   Navegación fluida entre páginas
-   Optimización de imágenes con Next.js Image

## 📱 Estructura de Navegación

```
🏠 Inicio (Landing)
├── 🛍️ Productos
│   ├── 📋 Lista de productos
│   ├── 🔍 Búsqueda por nombre
│   ├── 🏷️ Filtro por categorías
│   └── 📝 Detalles de producto
├── 🛒 Carrito de Compras
├── 👤 Usuario
│   ├── 📝 Registro
│   ├── 🔐 Login
│   └── 📊 Dashboard
└── ℹ️ Información
    ├── 👥 Sobre Nosotras
    ├── 📞 Contacto
    └── 📋 Términos y Condiciones
```

## 🎯 Características de UX/UI

### Diseño Visual

-   **Paleta de Colores**: Neutrales con acentos en rosa/rose
-   **Gradientes**: Fondos degradados para mayor profundidad visual
-   **Sombras**: Sistema de elevación con sombras suaves
-   **Animaciones**: Transiciones smooth y hover effects

### Componentes Reutilizables

-   Cards de productos responsivas
-   Formularios consistentes
-   Navbar adaptativa
-   Footer informativo
-   Filtros dinámicos

### Accesibilidad

-   Estructura semántica HTML
-   Contraste adecuado entre colores
-   Navegación por teclado
-   Textos alternativos en imágenes

## 🔄 Flujo de Usuario

1. **Descubrimiento**: Landing page atractiva con presentación de marca
2. **Exploración**: Navegación por categorías y productos
3. **Selección**: Vista detallada de productos con información completa
4. **Autenticación**: Registro/Login para realizar compras
5. **Compra**: Adición al carrito y procesamiento de pedido
6. **Gestión**: Dashboard personal para seguimiento

## 📈 Optimizaciones

### Performance

-   Componentes optimizados con React 19
-   Lazy loading de imágenes
-   Bundle splitting automático de Next.js
-   Renderizado estático cuando es posible

### SEO

-   Meta tags optimizados
-   Estructura de URLs amigable
-   Páginas estáticas para mejor indexación

### Responsive Design

-   Mobile-first approach
-   Breakpoints optimizados
-   Grid layouts flexibles
-   Tipografía responsiva

## 🚀 Deployment

### Preparación para Producción

#### Backend

1. **Configurar variables de entorno**:

    ```bash
    # Copiar el archivo de ejemplo
    cp back/.env.example back/.env

    # Configurar las variables necesarias
    PORT=3001
    DB_HOST=tu-host-de-base-de-datos
    DB_PORT=5432
    DB_USER=tu-usuario
    DB_PASSWORD=tu-contraseña
    DB_NAME=nombre-de-tu-base-de-datos
    JWT_SECRET=tu-clave-secreta-jwt
    ```

2. **Compilar el proyecto**:

    ```bash
    cd back
    npm install
    npm run build
    ```

3. **Iniciar en producción**:
    ```bash
    npm start
    ```

#### Frontend

1. **Configurar variables de entorno**:

    ```bash
    # En front/.env.local
    API_URL=https://tu-backend-url
    NEXT_PUBLIC_API_URL=https://tu-backend-url
    ```

2. **Compilar el proyecto**:

    ```bash
    cd front
    npm install
    npm run build
    ```

3. **Iniciar en producción**:
    ```bash
    npm start
    ```

### Opciones de Deployment

#### Vercel (Recomendado para Frontend)

-   Conecta tu repositorio de GitHub
-   Configura las variables de entorno en el dashboard
-   Deployment automático en cada push

#### Railway/Render (Para Backend)

-   Conecta tu repositorio
-   Configura las variables de entorno
-   Instala PostgreSQL como servicio adicional

#### Docker (Opcional)

```dockerfile
# Ejemplo para backend
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3001
CMD ["npm", "start"]
```

---

<div align="center">
  <p><strong>Desarrollado con ❤️ para empoderar a través de la moda deportiva</strong></p>
  <p><em>Frontend desarrollado con las mejores prácticas de desarrollo web moderno</em></p>
</div>
