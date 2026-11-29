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
- [x] **Fase 1:** Cimientos y estructura del grafo *(En progreso)*
- [in progress] **Fase 2:** Interactividad espacial (Drag & Drop, Pan, Zoom)
- [ ] **Fase 3:** Sistema de conexiones SVG
- [ ] **Fase 4:** Panel de propiedades y tipología de nodos
- [ ] **Fase 5:** Persistencia y exportación/importación

## Instalación Local
 
- **Clone el repositorio**
- git clone [https://github.com/enoff-jr/FlowState.git](https://github.com/enoff-jr/FlowState.git)

- **Entre en la carpeta e instala las dependencias**
- cd FlowState
- npm install

- **Inicie el servidor de desarrollo**
- npm run dev

## Características Implementadas

- **Lienzo Espacial:** Superficie de trabajo con cuadrícula de puntos de alto contraste.

- **Renderizado de Nodos:** Visualización dinámica de nodos con posicionamiento acelerado por GPU (`transform: translate`).

- **Interactividad (Drag & Drop):** Arrastrar y soltar nodos libremente en el espacio de trabajo mediante el hook personalizado `useNodeDrag`.


## Arquitectura del Proyecto


src/
    ├── components/   # Componentes visuales (Canvas, Node)
    ├── constants/    # Tipos de nodos y grafo inicial (nodeTypes, initialGraph)
    ├── hooks/        # Lógica interactiva desacoplada (useNodeDrag)
    ├── utils/        # Funciones matemáticas y utilidades auxiliares
    ├── App.jsx       # Estado principal del grafo
    └── main.jsx      # Punto de entrada
