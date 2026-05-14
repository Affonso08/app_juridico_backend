const express = require("express");

const cors = require("cors");

require("dotenv").config();

const database = require("./database");

const clientesRoutes = require("./routes/clientes");
const processosRoutes = require("./routes/processos");
const audienciasRoutes = require("./routes/audiencias");
const documentosRoutes = require("./routes/documentos");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api", clientesRoutes);
app.use("/api", processosRoutes);
app.use("/api", audienciasRoutes);
app.use("/api", documentosRoutes);

app.get("/", (req, res) => {
  res.send("API Jurídica funcionando");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
