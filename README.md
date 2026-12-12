<div align="center">

# Biblioweb

<img src="[docs/logo.png](https://drive.google.com/file/d/1EY3ymQ_Y3kklmP0oa2zZmIvZ7y2d7FX3/view?usp=sharing)" alt="Logo Biblioweb" width="220" />
**Creación de Sitio Web Full-Stack (Frontend + Backend) con Enfoque en Desarrollo en la Nube (Capa Gratuita) y Suite de Pruebas de Validación**

*Asignatura: Ingeniería Web*

<br/>

![Frontend](https://img.shields.io/badge/frontend-React%20%2B%20Vite-4c1?style=flat-square)
![Backend](https://img.shields.io/badge/backend-Express%20%2B%20pg-d946ef?style=flat-square)
![Database](https://img.shields.io/badge/database-PostgreSQL-d946ef?style=flat-square)
![Testing](https://img.shields.io/badge/qa-Jest%20%2B%20Postman-d946ef?style=flat-square)
![Cloud](https://img.shields.io/badge/cloud-Neon%20%2B%20Render%20%2B%20Vercel-d946ef?style=flat-square)

</div>

---

## Tecnologías

- **Frontend:** React, Vite, Axios
- **Backend:** Express, pg
- **Base de Datos:** PostgreSQL
- **Pruebas:** Postman, Jest
- **Despliegue en la Nube (Capa Gratuita):** Neon, Render, Vercel

---

## Requisitos Funcionales

- [ ] CRUD completo de libros funcional
- [ ] CRUD completo de categorías funcional
- [ ] Conexión PostgreSQL estable
- [ ] API RESTful con rutas definidas
- [ ] Frontend con 4 páginas (Home, Libros, Formulario de libro, detalles de libros)
- [ ] Postman collection con todos los casos
- [ ] Jest tests básicos implementados
- [ ] Desplegado en Neon + Render + Vercel (pendiente de verificar)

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
