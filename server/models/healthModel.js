const db = require("../config/db");

async function pingDatabase() {
  await db.query("SELECT 1 AS database_ready");
}

module.exports = {
  pingDatabase,
};
