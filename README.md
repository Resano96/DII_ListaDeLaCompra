# ListaDeLaCompra (React)

Proyecto sencillo en React que permite crear una lista de la compra: añadir elementos, marcarlos como comprados, eliminarlos y vaciar la lista.

## Funcionalidades

- Añadir elementos a la lista (con validación para evitar texto vacío).
- Mostrar contador de elementos.
- Marcar un elemento como **Comprado / No comprado**.
- Eliminar elementos individuales.
- Vaciar la lista completa.

## Tecnologías

- React (hooks: useState)
- CSS (estilos en App.css y Task.css)

## Estructura del proyecto (archivos principales)

- App.jsx: componente principal. Gestiona el estado global de la lista (tasks) y el valor del input (task).
- components/Form.jsx: formulario para añadir nuevos elementos.
- components/Task.jsx: representa cada elemento de la lista (marcar comprado y eliminar).
- App.css y Task.css: estilos generales y estilos de cada tarea.

## Cómo ejecutar el proyecto

1. Instalar dependencias:

   npm install

2. Ejecutar en desarrollo:
   npm run dev
3. Abrir la URL que aparece en consola (normalmente http://localhost:5173 si usas Vite).

## Notas

- El estado de “comprado” se gestiona dentro de Task.jsx (estado local). Si recargas la página, se reinicia.
- La lista se mantiene en memoria (no se guarda en base de datos ni en localStorage).