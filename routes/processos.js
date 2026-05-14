const express = require("express");

const router = express.Router();

const database = require("../database");

router.post("/processos", (req, res) => {
  const { cliente_id, numero, status, audiencia, observacoes } = req.body;

  const sql = `
    INSERT INTO processos
    (cliente_id, numero, status, audiencia, observacoes)
    VALUES (?, ?, ?, ?, ?)
  `;

  database.query(
    sql,
    [cliente_id, numero, status, audiencia, observacoes],
    (err, result) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          erro: "Erro ao salvar processo",
        });
      }

      res.status(201).json({
        mensagem: "Processo salvo com sucesso",
        id: result.insertId,
      });
    },
  );
});

router.get("/processos", (req, res) => {
  const sql = `
    SELECT 
      processos.*,
      clientes.nome AS cliente_nome
    FROM processos
    INNER JOIN clientes
      ON clientes.id = processos.cliente_id
    ORDER BY processos.id DESC
  `;

  database.query(sql, (err, results) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        erro: "Erro ao buscar processos",
      });
    }

    res.json(results);
  });
});

router.delete("/processos/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    DELETE FROM processos
    WHERE id = ?
  `;

  database.query(sql, [id], (err) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        erro: "Erro ao remover processo",
      });
    }

    res.json({
      mensagem: "Processo removido com sucesso",
    });
  });
});

module.exports = router;
