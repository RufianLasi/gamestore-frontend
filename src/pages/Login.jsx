import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      let data;
      if (isRegister) {
        data = await register(name, email, password);
      } else {
        data = await login(email, password);
      }
      const userRole = data.user?.role || data.role;
      navigate(userRole === "ROLE_ADMIN" || userRole === "ADMIN" ? "/admin" : "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setIsRegister(false);
    setEmail(demoEmail);
    setPassword(demoPass);
    setError("");
  };

  return (
    <div className="container py-5">
      <div className="card p-4 border-0 shadow-lg mx-auto" style={{ maxWidth: "460px", backgroundColor: "#171226" }}>
        <h2 className="h4 fw-bold text-center text-warning mb-4">
          <i className="bi bi-person-lock me-2"></i>
          {isRegister ? "Crear Cuenta" : "Iniciar Sesión"}
        </h2>

        {error && (
          <div className="alert alert-danger py-2 small fw-semibold" role="alert">
            <i className="bi bi-exclamation-circle me-2"></i>{error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="mb-3">
              <label className="form-label">Nombre Completo</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ej. Ignacio Rojas"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Correo Electrónico</label>
            <input
              type="email"
              className="form-control"
              placeholder="usuario@gamestore.cl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-purple-gamestore w-100 fw-bold" disabled={loading}>
            {loading ? "Procesando..." : isRegister ? "Registrarse" : "Entrar"}
          </button>
        </form>

        <div className="text-center mt-3">
          <button
            type="button"
            className="btn btn-link text-warning text-decoration-none small"
            onClick={() => { setIsRegister(!isRegister); setError(""); }}
          >
            {isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate aquí"}
          </button>
        </div>

        <hr className="border-secondary my-3" />
        <div className="text-center">
          <small className="text-muted d-block mb-2">Accesos rápidos de prueba:</small>
          <div className="d-flex justify-content-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-warning"
              onClick={() => fillDemo("admin@gamestore.cl", "admin123")}
            >
              Demo Admin
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-info"
              onClick={() => fillDemo("cliente@gamestore.cl", "cliente123")}
            >
              Demo Cliente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};