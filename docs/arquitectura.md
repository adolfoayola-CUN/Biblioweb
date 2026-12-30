# Arquitectura local

Objetivo: gestionar un catálogo de libros y categorías, con enlaces de lectura. Requisitos funcionales: inicio, listado, detalle, alta/edición/borrado de libros, CRUD de categorías.
No funcionales: interfaz adaptable, validación de entradas, persistencia local, API JSON, separación de capas y configuración por entorno.

```mermaid
flowchart TD
 U[Navegador] --> F[React / Bootstrap / Vite]
 F -->|HTTP JSON /api| B[Express / rutas / controladores]
 B -->|SQL parametrizado| D[(SQLite)]
```
