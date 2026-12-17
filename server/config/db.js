const mysql = require("mysql2/promise");
const env = require("./env");

const pool = mysql.createPool({
  host: env.database.host,
  port: env.database.port,
  user: env.database.user,
  password: env.database.password,
  database: env.database.database,
  waitForConnections: true,
  connectionLimit: env.database.connectionLimit,
  queueLimit: env.database.queueLimit,
  charset: "utf8mb4",
  timezone: "Z",
});

module.exports = pool;
