const db = require("../config/db");

async function findRoleByName(name) {
  const [rows] = await db.query(
    "SELECT id, name FROM roles WHERE name = ? LIMIT 1",
    [name]
  );
  return rows[0] || null;
}

async function findUserByEmail(email) {
  const [rows] = await db.query(
    `SELECT users.id, users.email, users.password_hash, users.email_verified_at,
            users.status, roles.name AS role_name
     FROM users
     INNER JOIN roles ON roles.id = users.role_id
     WHERE users.email = ?
     LIMIT 1`,
    [email]
  );
  return rows[0] || null;
}

async function findUserById(id) {
  const [rows] = await db.query(
    `SELECT users.id, users.email, users.email_verified_at, users.status,
            roles.name AS role_name, user_profiles.full_name,
            user_profiles.language
     FROM users
     INNER JOIN roles ON roles.id = users.role_id
     LEFT JOIN user_profiles ON user_profiles.user_id = users.id
     WHERE users.id = ?
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

async function createAccount({ email, passwordHash, fullName, language }) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    const role = await findRoleByName("registered_user");

    if (!role) {
      throw new Error("REGISTERED_USER_ROLE_MISSING");
    }

    const [userResult] = await connection.execute(
      `INSERT INTO users (role_id, email, password_hash, status)
       VALUES (?, ?, ?, 'active')`,
      [role.id, email, passwordHash]
    );

    await connection.execute(
      `INSERT INTO user_profiles (user_id, full_name, language)
       VALUES (?, ?, ?)`,
      [userResult.insertId, fullName, language]
    );

    await connection.commit();
    return { id: userResult.insertId, email };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function updateLastLogin(userId) {
  await db.execute(
    "UPDATE users SET last_login_at = UTC_TIMESTAMP() WHERE id = ?",
    [userId]
  );
}

async function updatePassword(userId, passwordHash) {
  await db.execute(
    "UPDATE users SET password_hash = ? WHERE id = ?",
    [passwordHash, userId]
  );
}

async function createEmailVerificationToken({ userId, tokenHash, expiresAt }) {
  await db.execute(
    `INSERT INTO email_verification_tokens
       (user_id, token_hash, expires_at)
     VALUES (?, ?, ?)`,
    [userId, tokenHash, expiresAt]
  );
}

async function consumeEmailVerificationToken(tokenHash) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      `SELECT id, user_id, expires_at, used_at
       FROM email_verification_tokens
       WHERE token_hash = ?
       LIMIT 1
       FOR UPDATE`,
      [tokenHash]
    );
    const token = rows[0];

    if (!token || token.used_at || new Date(token.expires_at) <= new Date()) {
      await connection.rollback();
      return false;
    }

    await connection.execute(
      `UPDATE users
       SET email_verified_at = COALESCE(email_verified_at, UTC_TIMESTAMP())
       WHERE id = ?`,
      [token.user_id]
    );
    await connection.execute(
      "UPDATE email_verification_tokens SET used_at = UTC_TIMESTAMP() WHERE id = ?",
      [token.id]
    );
    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function createPasswordResetToken({ userId, tokenHash, expiresAt }) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    await connection.execute(
      "DELETE FROM password_reset_tokens WHERE user_id = ?",
      [userId]
    );
    await connection.execute(
      `INSERT INTO password_reset_tokens
         (user_id, token_hash, expires_at)
       VALUES (?, ?, ?)`,
      [userId, tokenHash, expiresAt]
    );
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function consumePasswordResetToken({ tokenHash, passwordHash }) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      `SELECT id, user_id, expires_at, used_at
       FROM password_reset_tokens
       WHERE token_hash = ?
       LIMIT 1
       FOR UPDATE`,
      [tokenHash]
    );
    const token = rows[0];

    if (!token || token.used_at || new Date(token.expires_at) <= new Date()) {
      await connection.rollback();
      return false;
    }

    await connection.execute(
      "UPDATE users SET password_hash = ? WHERE id = ?",
      [passwordHash, token.user_id]
    );
    await connection.execute(
      "UPDATE password_reset_tokens SET used_at = UTC_TIMESTAMP() WHERE id = ?",
      [token.id]
    );
    await connection.execute(
      "DELETE FROM password_reset_tokens WHERE user_id = ?",
      [token.user_id]
    );
    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = {
  findRoleByName,
  findUserByEmail,
  findUserById,
  createAccount,
  updateLastLogin,
  updatePassword,
  createEmailVerificationToken,
  consumeEmailVerificationToken,
  createPasswordResetToken,
  consumePasswordResetToken,
};
