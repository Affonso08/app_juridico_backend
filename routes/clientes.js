const express = require("express");

const router = express.Router();

const database = require("../database");

router.post("/clientes", (req, res) => {
  const { nome, documento, telefone } = req.body;

  const sql = `
    INSERT INTO clientes
    (nome, documento, telefone)
    VALUES (?, ?, ?)
  `;

  database.query(
    sql,

    [nome, documento, telefone],

    (err, result) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          erro: "Erro ao salvar cliente",
        });
      }

      res.status(201).json({
        mensagem: "Cliente salvo com sucesso",

        id: result.insertId,
      });
    },
  );
});

router.get("/clientes", (req, res) => {
  const sql = `
    SELECT * FROM clientes
    ORDER BY id DESC
  `;

  database.query(
    sql,

    (err, results) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          erro: "Erro ao buscar clientes",
        });
      }

      res.json(results);
    },
  );
});

router.delete("/clientes/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    DELETE FROM clientes
    WHERE id = ?
  `;

  database.query(
    sql,

    [id],

    (err) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          erro: "Erro ao remover cliente",
        });
      }

      res.json({
        mensagem: "Cliente removido com sucesso",
      });
    },
  );
});

module.exports = router;
