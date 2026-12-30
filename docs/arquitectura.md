# Arquitectura local

Objetivo: gestionar un catálogo de libros y categorías, con enlaces de lectura. Requisitos funcionales: inicio, listado, detalle, alta/edición/borrado de libros, CRUD de categorías.
No funcionales: interfaz adaptable, validación de entradas, persistencia local, API JSON, separación de capas y configuración por entorno.

```mermaid
flowchart TD
 U[Navegador] --> F[React / Bootstrap / Vite]
 F -->|HTTP JSON /api| B[Express / rutas / controladores]
 B -->|SQL parametrizado| D[(SQLite)]
```
```mermaid
erDiagram
 CATEGORIES o|--o{ BOOKS : clasifica
 CATEGORIES { 
 int id PK
 string name
 string description
 }
 BOOKS {
 int id PK
 string title
 string author
 int year
 string description
 string pdf_url
 int category_id FK
 }
```

SQLite integrado en Node evita dependencias nativas adicionales; React conserva las vistas originales; Bootstrap local evita depender de CDN. Express conserva el framework requerido. Una categoría con libros no puede eliminarse. Los libros pueden no tener categoría.

## Roles propuestos (asignar nombres reales)

| Rol | Archivos |
|---|---|
| Ayela Torres - Frontend | frontend/src,pages,services, |
| Damian Ojeda- Backend | backend/app.js, server.js, routes/, controllers/ |
| Adolfo Ayola - Arquitectura y nube | backend/config/, docs/arquitectura.md/ |
| Angela Acosta - QA | backend/tests/, qa/, docs/qa.md |

Cloud: despliegue desde hosting compartido de Inmotion
