const express = require("express");

const router = express.Router();

const database = require("../database");

router.post("/audiencias", (req, res) => {
  const {
    cliente_id,
    processo,
    data_audiencia,
    hora,
    local_audiencia,
    observacoes,
  } = req.body;

  const sql = `
    INSERT INTO audiencias
    (
      cliente_id,
      processo,
      data_audiencia,
      hora,
      local_audiencia,
      observacoes
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  database.query(
    sql,
    [cliente_id, processo, data_audiencia, hora, local_audiencia, observacoes],
    (err, result) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          erro: "Erro ao salvar audiência",
        });
      }

      res.status(201).json({
        mensagem: "Audiência salva com sucesso",
        id: result.insertId,
      });
    },
  );
});

router.get("/audiencias", (req, res) => {
  const sql = `
    SELECT 
      audiencias.*,
      clientes.nome AS cliente_nome
    FROM audiencias
    INNER JOIN clientes
      ON clientes.id = audiencias.cliente_id
    ORDER BY audiencias.id DESC
  `;

  database.query(sql, (err, results) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        erro: "Erro ao buscar audiências",
      });
    }

    res.json(results);
  });
});

router.delete("/audiencias/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    DELETE FROM audiencias
    WHERE id = ?
  `;

  database.query(sql, [id], (err) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        erro: "Erro ao remover audiência",
      });
    }

    res.json({
      mensagem: "Audiência removida com sucesso",
    });
  });
});

module.exports = router;
