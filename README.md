<div align="center">

# Biblioweb

<img src="docs/logo biblioteca.png" alt="Logo Biblioweb" width="220" />

<br/>

**Creación de un Sitio Web Full-Stack (Frontend + Backend) con Despliegue en la Nube y Suite de Pruebas de Validación**

*Asignatura: Ingeniería Web*

<br/>

![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?style=flat-square)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=flat-square)
![Database](https://img.shields.io/badge/Database-SQLite-003B57?style=flat-square)
![Diseño](https://img.shields.io/badge/Diseño-Bootstrap-7952B3?style=flat-square)
![Testing](https://img.shields.io/badge/QA-Jest%20%2B%20Postman-FF6C37?style=flat-square)
![Cloud](https://img.shields.io/badge/Cloud-InMotion%20Hosting-D71920?style=flat-square)

</div>

---

## Descripción

Biblioweb es una aplicación web orientada a la gestión de una biblioteca digital, que permite consultar, registrar, editar y eliminar libros y categorías, así como acceder a documentos PDF mediante enlaces externos.

El proyecto implementa una arquitectura cliente-servidor con separación entre las capas de presentación, lógica de negocio y persistencia de datos, integradas mediante una API RESTful.

Su desarrollo prioriza la simplicidad, la facilidad de mantenimiento, el diseño responsivo y el aseguramiento de la calidad del software.

---
## Tecnologías

- **Frontend:** React, Vite, Axios y React Router.
- **Diseño responsivo:** Bootstrap y CSS.
- **Backend:** Node.js y Express.
- **Base de datos:** SQLite.
- **Pruebas automatizadas:** Jest y Supertest.
- **Pruebas de API:** Postman.
- **Control de versiones:** Git y GitHub.
- **Despliegue:** InMotion Hosting Power Plan, mediante cPanel.
- **Entorno de ejecución:** Node.js 22.13 o superior.

---

## Requisitos Funcionales

- [x] CRUD completo de libros.
- [x] CRUD completo de categorías.
- [x] Consulta del catálogo bibliográfico.
- [x] Visualización detallada de libros.
- [x] Acceso a documentos PDF mediante enlaces.
- [x] Persistencia de datos mediante SQLite.
- [x] API RESTful con 10 endpoints.
- [x] Validación de datos y manejo de errores.
- [x] Autorización administrativa configurable.
- [x] Frontend con cinco vistas funcionales.
- [x] Diseño responsivo.

---

## Estructura del Proyecto

```text
Biblioweb/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Books.jsx
│   │   │   ├── BookForm.jsx
│   │   │   ├── BookDetail.jsx
│   │   │   └── Categories.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── index.css v1.1
│   ├── index.html v1.1
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── config/
│   ├── tests/
│   │   └── api.test.js
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── qa/
│   └── postman/
│       └── biblioweb-collection.json
│
├── docs/
├── arquitectura/
├── .gitignore
└── README.md
```
