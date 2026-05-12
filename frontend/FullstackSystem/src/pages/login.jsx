import { useState } from "react";
import api from "../api/api";

function Login({ onLogin }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", form);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      onLogin();
    } catch (error) {
      setError("E-mail ou senha inválidos.");
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-info">
          <h1>Admin Dashboard</h1>
          <p>Sistema Full Stack para gerenciamento de clientes.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Login</h2>
          <p>Acesse sua conta administrativa</p>

          {error && <span className="error-message">{error}</span>}

          <label>E-mail</label>
          <input
            type="email"
            name="email"
            placeholder="Digite seu e-mail"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Senha</label>
          <input
            type="password"
            name="password"
            placeholder="Digite sua senha"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Entrar</button>
        </form>
      </section>
    </main>
  );
}

export default Login;