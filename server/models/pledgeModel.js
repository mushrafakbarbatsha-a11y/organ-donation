const db = require("../config/db");

async function createPledge({
  userId,
  preferences,
  verificationCode,
  acknowledgementNumber,
}) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    const [pledgeResult] = await connection.execute(
      `INSERT INTO donor_pledges
         (user_id, status, consent_acknowledged_at, preferences,
          verification_code, acknowledgement_number)
       VALUES (?, 'submitted', UTC_TIMESTAMP(), ?, ?, ?)`,
      [
        userId,
        JSON.stringify(preferences),
        verificationCode,
        acknowledgementNumber,
      ]
    );
    await connection.execute(
      `INSERT INTO pledge_audit_logs
         (pledge_id, user_id, action, details)
       VALUES (?, ?, 'created', ?)`,
      [
        pledgeResult.insertId,
        userId,
        JSON.stringify({ acknowledgement_number: acknowledgementNumber }),
      ]
    );
    await connection.commit();
    return pledgeResult.insertId;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function findPledgesByUserId(userId) {
  const [rows] = await db.query(
    `SELECT id, status, consent_acknowledged_at, preferences,
            verification_code, acknowledgement_number, created_at, updated_at
     FROM donor_pledges
     WHERE user_id = ?
     ORDER BY created_at DESC`,
    [userId]
  );
  return rows;
}

async function findPledgeByIdForUser({ pledgeId, userId }) {
  const [rows] = await db.query(
    `SELECT id, status, consent_acknowledged_at, preferences,
            verification_code, acknowledgement_number, created_at, updated_at
     FROM donor_pledges
     WHERE id = ? AND user_id = ?
     LIMIT 1`,
    [pledgeId, userId]
  );
  return rows[0] || null;
}

async function updatePledge({ pledgeId, userId, preferences }) {
  const [result] = await db.execute(
    `UPDATE donor_pledges
     SET preferences = ?
     WHERE id = ? AND user_id = ? AND status = 'submitted'`,
    [JSON.stringify(preferences), pledgeId, userId]
  );

  if (result.affectedRows === 0) {
    return false;
  }

  await db.execute(
    `INSERT INTO pledge_audit_logs
       (pledge_id, user_id, action, details)
     VALUES (?, ?, 'updated', ?)`,
    [pledgeId, userId, JSON.stringify({ preferences })]
  );
  return true;
}

async function withdrawPledge({ pledgeId, userId }) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    const [result] = await connection.execute(
      `UPDATE donor_pledges
       SET status = 'withdrawn'
       WHERE id = ? AND user_id = ? AND status = 'submitted'`,
      [pledgeId, userId]
    );

    if (result.affectedRows === 0) {
      await connection.rollback();
      return false;
    }

    await connection.execute(
      `INSERT INTO pledge_audit_logs
         (pledge_id, user_id, action, details)
       VALUES (?, ?, 'withdrawn', ?)`,
      [pledgeId, userId, JSON.stringify({ status: "withdrawn" })]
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

async function findPledgeByVerificationCode(verificationCode) {
  const [rows] = await db.query(
    `SELECT status, acknowledgement_number, created_at
     FROM donor_pledges
     WHERE verification_code = ?
     LIMIT 1`,
    [verificationCode]
  );
  return rows[0] || null;
}

module.exports = {
  createPledge,
  findPledgesByUserId,
  findPledgeByIdForUser,
  updatePledge,
  withdrawPledge,
  findPledgeByVerificationCode,
};
