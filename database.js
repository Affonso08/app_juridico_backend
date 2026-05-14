const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: process.env.MYSQLHOST || "localhost",
  port: process.env.MYSQLPORT || 3306,
  user: process.env.MYSQLUSER || "root",
  password: process.env.MYSQLPASSWORD || "root",
  database: process.env.MYSQLDATABASE || "app_juridico",
});

connection.connect((err) => {
  if (err) {
    console.error("Erro ao conectar MySQL:", err);
    return;
  }

  console.log("MySQL conectado com sucesso!");
});

module.exports = connection;
