const pool = require("../database");

const getClients = async (req, res) => {
  try {
    const [clients] = await pool.query(
      "SELECT * FROM clients ORDER BY id DESC"
    );

    return res.json(clients);
  } catch (error) {
    console.error("Erro ao listar clientes:", error);
    return res.status(500).json({ message: "Erro ao listar clientes." });
  }
};

const getClientById = async (req, res) => {
  try {
    const { id } = req.params;

    const [clients] = await pool.query(
      "SELECT * FROM clients WHERE id = ?",
      [id]
    );

    if (clients.length === 0) {
      return res.status(404).json({ message: "Cliente não encontrado." });
    }

    return res.json(clients[0]);
  } catch (error) {
    console.error("Erro ao buscar cliente:", error);
    return res.status(500).json({ message: "Erro ao buscar cliente." });
  }
};

const createClient = async (req, res) => {
  try {
    const { name, email, phone, company } = req.body;

    if (!name) {
      return res.status(400).json({ message: "O nome é obrigatório." });
    }

    const [result] = await pool.query(
      `INSERT INTO clients (name, email, phone, company)
       VALUES (?, ?, ?, ?)`,
      [name, email, phone, company]
    );

    return res.status(201).json({
      message: "Cliente cadastrado com sucesso.",
      client: {
        id: result.insertId,
        name,
        email,
        phone,
        company,
      },
    });
  } catch (error) {
    console.error("Erro ao cadastrar cliente:", error);
    return res.status(500).json({ message: "Erro ao cadastrar cliente." });
  }
};

const updateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, company } = req.body;

    const [result] = await pool.query(
      `UPDATE clients
       SET name = ?, email = ?, phone = ?, company = ?
       WHERE id = ?`,
      [name, email, phone, company, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Cliente não encontrado." });
    }

    return res.json({
      message: "Cliente atualizado com sucesso.",
      client: {
        id,
        name,
        email,
        phone,
        company,
      },
    });
  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    return res.status(500).json({ message: "Erro ao atualizar cliente." });
  }
};

const deleteClient = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      "DELETE FROM clients WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Cliente não encontrado." });
    }

    return res.json({ message: "Cliente excluído com sucesso." });
  } catch (error) {
    console.error("Erro ao excluir cliente:", error);
    return res.status(500).json({ message: "Erro ao excluir cliente." });
  }
};

module.exports = {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
};