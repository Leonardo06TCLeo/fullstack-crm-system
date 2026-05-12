import { useEffect, useState } from "react";
import api from "../api/api";

function Dashboard({ onLogout }) {
  const [clients, setClients] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const user = JSON.parse(localStorage.getItem("user"));

  async function loadClients() {
    try {
      const response = await api.get("/clients");
      setClients(response.data);
    } catch (error) {
      setMessage("Erro ao carregar clientes.");
    }
  }

  useEffect(() => {
    loadClients();
  }, []);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await api.put(`/clients/${editingId}`, form);
        setMessage("Cliente atualizado com sucesso.");
      } else {
        await api.post("/clients", form);
        setMessage("Cliente cadastrado com sucesso.");
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
      });

      setEditingId(null);
      loadClients();
    } catch (error) {
      setMessage("Erro ao salvar cliente.");
    }
  }

  function handleEdit(client) {
    setEditingId(client.id);

    setForm({
      name: client.name || "",
      email: client.email || "",
      phone: client.phone || "",
      company: client.company || "",
    });
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Tem certeza que deseja excluir este cliente?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/clients/${id}`);
      setMessage("Cliente excluído com sucesso.");
      loadClients();
    } catch (error) {
      setMessage("Erro ao excluir cliente.");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
    });
  }

  return (
    <main className="dashboard-page">
      <aside className="sidebar">
        <h2>FullStack CRM</h2>

        <nav>
          <span>Dashboard</span>
          <span>Clientes</span>
          <span>Relatórios</span>
          <span>Configurações</span>
        </nav>

        <button onClick={onLogout}>Sair</button>
      </aside>

      <section className="dashboard-content">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Bem-vindo, {user?.name || "usuário"}.</p>
          </div>

          <div className="header-card">
            <strong>{clients.length}</strong>
            <span>clientes cadastrados</span>
          </div>
        </header>

        <section className="cards-grid">
          <div className="stat-card">
            <span>Total de clientes</span>
            <strong>{clients.length}</strong>
          </div>

          <div className="stat-card">
            <span>Status</span>
            <strong>Ativo</strong>
          </div>

          <div className="stat-card">
            <span>Sistema</span>
            <strong>Online</strong>
          </div>
        </section>

        <section className="content-grid">
          <form className="client-form" onSubmit={handleSubmit}>
            <h2>{editingId ? "Editar cliente" : "Novo cliente"}</h2>

            {message && <p className="info-message">{message}</p>}

            <label>Nome</label>
            <input
              type="text"
              name="name"
              placeholder="Nome do cliente"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>E-mail</label>
            <input
              type="email"
              name="email"
              placeholder="email@exemplo.com"
              value={form.email}
              onChange={handleChange}
            />

            <label>Telefone</label>
            <input
              type="text"
              name="phone"
              placeholder="(16) 99999-9999"
              value={form.phone}
              onChange={handleChange}
            />

            <label>Empresa</label>
            <input
              type="text"
              name="company"
              placeholder="Nome da empresa"
              value={form.company}
              onChange={handleChange}
            />

            <button type="submit">
              {editingId ? "Salvar alterações" : "Cadastrar cliente"}
            </button>

            {editingId && (
              <button
                type="button"
                className="secondary-button"
                onClick={cancelEdit}
              >
                Cancelar edição
              </button>
            )}
          </form>

          <div className="table-card">
            <h2>Clientes cadastrados</h2>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Telefone</th>
                    <th>Empresa</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {clients.length === 0 ? (
                    <tr>
                      <td colSpan="5">Nenhum cliente cadastrado.</td>
                    </tr>
                  ) : (
                    clients.map((client) => (
                      <tr key={client.id}>
                        <td>{client.name}</td>
                        <td>{client.email}</td>
                        <td>{client.phone}</td>
                        <td>{client.company}</td>
                        <td>
                          <button
                            className="small-button"
                            onClick={() => handleEdit(client)}
                          >
                            Editar
                          </button>

                          <button
                            className="small-button danger"
                            onClick={() => handleDelete(client.id)}
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

export default Dashboard;