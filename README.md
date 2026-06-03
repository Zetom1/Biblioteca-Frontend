# Sistema de Gestión de Biblioteca - Frontend 💻🎨

Este repositorio contiene la interfaz de usuario para el Sistema de Gestión de Biblioteca. Está desarrollado utilizando **Vue 3** y la **Composition API**, ofreciendo una experiencia de usuario ágil, reactiva y moderna.

El proyecto actúa como un cliente SPA (Single Page Application) desacoplado, que consume de forma asíncrona los servicios expuestos por la API en Spring Boot.

*Enlace al repositorio del Backend:* [Repositorio Backend - Spring Boot](https://github.com/Zetom1/Biblioteca-BackEnd)

---

## 🛠️ Tecnologías Utilizadas

- **Vue 3** (Composition API)
- **Vite** (Herramienta de construcción y servidor de desarrollo rápido)
- **JavaScript / TypeScript**
- **Fetch API / Axios** (Para la comunicación asíncrona HTTP)
- **HTML5 & CSS3** (Diseño adaptable basado en componentes)

## ⚡ Características Clave

- **Catálogo Reactivo:** Renderizado dinámico de los libros disponibles mediante directivas reactivas (`v-for`).
- **Arquitectura Basada en Componentes:** Organización modular del código para facilitar el mantenimiento visual.
- **Integración con API:** Consumo directo de endpoints del backend para actualizar el stock e inventario en tiempo real.
- **Diseño Visual en Tarjetas:** Interfaz limpia que simula un catálogo real mediante tarjetas interactivas (Cards) con soporte para portadas dinámicas.

## 🔌 Conexión con el Backend (CORS)

El frontend está configurado para comunicarse con el servidor local del backend. Recuerda habilitar la anotación `@CrossOrigin` en tus controladores de Spring Boot para permitir que las peticiones asíncronas desde el puerto de Vite sean aceptadas correctamente.

## 🚀 Instrucciones de Configuración Local

### Requisitos Previos
- Node.js instalado en tu equipo.

### Pasos para Ejecutar
1. Clona este repositorio:
   ```bash
   git clone [https://github.com/Zetom1/Biblioteca-BackEnd.git](https://github.com/Zetom1/Biblioteca-BackEnd.git)
