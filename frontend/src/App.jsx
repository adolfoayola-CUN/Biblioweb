import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookForm from "./pages/BookForm";
import BookDetail from "./pages/BookDetail";
import Categories from "./pages/Categories";

function App() {
  return (
    <Router>
      <header className="container py-2 d-flex flex-wrap gap-2 justify-content-end">
        <button className="btn btn-outline-secondary btn-sm" onClick={() => {
          const key = window.prompt('Clave administrativa (vacía para cerrar sesión)');
          if (key !== null) { if (key) sessionStorage.setItem('adminKey', key); else sessionStorage.removeItem('adminKey'); }
        }}>Clave administrativa</button>
      </header>
      <main><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/new" element={<BookForm />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/books/:id/edit" element={<BookForm />} />
        <Route path="/categories" element={<Categories />} />
      <Route path="*" element={<Home />} />
      </Routes></main>
    </Router>
  );
}

export default App;
