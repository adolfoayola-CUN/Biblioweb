# Biblioweb

[![Status](https://img.shields.io/badge/STATUS-EN%20DESARROLLO-65a30d?style=flat-square)]()
[![License](https://img.shields.io/badge/LICENSE-NOT%20SPECIFIED-65a30d?style=flat-square)]()

**Asignatura / Materia:** Ingeniería Web  
Creación de Sitio Web Full-Stack (Frontend + Backend) con Enfoque en Desarrollo en la Nube (Capa Gratuita) y Suite de Pruebas de Validación

---

## Requisitos Funcionales

- CRUD completo de libros funcional
- CRUD completo de categorías funcional
- Conexión PostgreSQL estable
- API RESTful con rutas definidas
- Frontend con 4 páginas (Home, Libros, Formulario de libro, detalles de libros)
- Postman collection con todos los casos
- Jest tests básicos implementados
- Desplegado en Neon + Render + Vercel (pendiente de verificar)

---

## Estructura

```text
biblioweb-cloud/
├── frontend/              # React + Vite
│   ├── src/
│   │   ├── pages/        # Home, Books, BookForm, BookDetail
│   │   ├── services/     # api.js (Axios)
│   │   └── App.jsx       # Router
│   └── package.json
│
├── backend/               # Express + pg
│   ├── controllers/      # books.controller, categories.controller
│   ├── routes/           # books.routes, categories.routes
│   ├── models/           # book.model, category.model
│   ├── config/           # database.js
│   └── server.js
│
├── qa/                    # Testing
│   ├── postman/          # Collection completa
│   └── jest/             # Unit tests
│
└── docs/                  # Documentación
    ├── architecture/     # Diagramas y patrones
    ├── mer/              # Sequence diagrams
    ├── cloud/            # Despliegue en la nube
    └── informe/          # Este archivo
├── README.md
```
