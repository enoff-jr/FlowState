# Flowstate

Editor visual interactivo basado en web para la creación, conexión y gestión de diagramas de procesos mediante nodos. Desarrollado con una arquitectura *local-first* sin dependencias de servidor.

## Stack Tecnológico
- **Core:** React + Vite (JavaScript)
- **Estilos:** CSS3 nativo
- **Iconografía:** Lucide React

## Arquitectura Planificada
El sistema separa estrictamente la lógica de datos de la representación visual:
- **Estado del Grafo:** Única fuente de la verdad para nodos, conexiones y transformaciones de cámara (pan/zoom).
- **Capa de Nodos:** Renderizado DOM optimizado mediante posicionamiento absoluto.
- **Capa Vectorial:** Trazado dinámico de conexiones mediante SVG nativo.
- **Persistencia:** Almacenamiento local mediante `localStorage` y serialización en JSON.

## Estado del Desarrollo
- [x] Definición de arquitectura y roadmap
- [ ] **Fase 1:** Cimientos y estructura del grafo *(En progreso)*
- [ ] **Fase 2:** Interactividad espacial (Drag & Drop, Pan, Zoom)
- [ ] **Fase 3:** Sistema de conexiones SVG
- [ ] **Fase 4:** Panel de propiedades y tipología de nodos
- [ ] **Fase 5:** Persistencia y exportación/importación

## Instalación Local
*(Se completará al finalizar la configuración del entorno en la Fase 1)*