const db = require("../config/db");

async function findVolunteerByUserId(userId) {
  const [rows] = await db.query(
    `SELECT volunteers.id, volunteers.user_id, volunteers.availability,
            volunteers.skills, volunteers.approval_status,
            volunteers.approved_by, volunteers.created_at, volunteers.updated_at,
            users.email, user_profiles.full_name
     FROM volunteers
     INNER JOIN users ON users.id = volunteers.user_id
     LEFT JOIN user_profiles ON user_profiles.user_id = users.id
     WHERE volunteers.user_id = ?
     LIMIT 1`,
    [userId]
  );
  return rows[0] || null;
}

async function registerVolunteer({ userId, availability, skills }) {
  const [result] = await db.execute(
    `INSERT INTO volunteers (user_id, availability, skills, approval_status)
     VALUES (?, ?, ?, 'pending')`,
    [userId, availability, skills]
  );
  return result.insertId;
}

async function updateVolunteer({ userId, availability, skills }) {
  const [result] = await db.execute(
    `UPDATE volunteers
     SET availability = ?, skills = ?
     WHERE user_id = ?`,
    [availability, skills, userId]
  );
  return result.affectedRows > 0;
}

async function findManagedVolunteers() {
  const [rows] = await db.query(
    `SELECT volunteers.id, volunteers.user_id, volunteers.availability,
            volunteers.skills, volunteers.approval_status,
            volunteers.created_at, users.email, user_profiles.full_name
     FROM volunteers
     INNER JOIN users ON users.id = volunteers.user_id
     LEFT JOIN user_profiles ON user_profiles.user_id = users.id
     ORDER BY volunteers.created_at DESC`
  );
  return rows;
}

async function findVolunteerById(id) {
  const [rows] = await db.query(
    `SELECT volunteers.id, volunteers.user_id, volunteers.approval_status,
            users.email
     FROM volunteers
     INNER JOIN users ON users.id = volunteers.user_id
     WHERE volunteers.id = ?
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

async function updateApproval({ volunteerId, status, approvedBy }) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      `SELECT user_id
       FROM volunteers
       WHERE id = ?
       LIMIT 1
       FOR UPDATE`,
      [volunteerId]
    );

    if (!rows[0]) {
      await connection.rollback();
      return null;
    }

    await connection.execute(
      `UPDATE volunteers
       SET approval_status = ?, approved_by = ?
       WHERE id = ?`,
      [status, approvedBy, volunteerId]
    );

    if (status === "approved") {
      const [roleRows] = await connection.execute(
        "SELECT id FROM roles WHERE name = 'volunteer' LIMIT 1"
      );

      if (!roleRows[0]) {
        throw new Error("VOLUNTEER_ROLE_MISSING");
      }

      await connection.execute(
        "UPDATE users SET role_id = ? WHERE id = ?",
        [roleRows[0].id, rows[0].user_id]
      );
    }

    await connection.commit();
    return rows[0].user_id;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function findCampaignHistory(userId) {
  const [rows] = await db.query(
    `SELECT campaigns.id, campaigns.title, campaigns.slug,
            campaigns.event_date, campaigns.location, campaigns.city,
            campaigns.state, campaign_registrations.status
     FROM campaign_registrations
     INNER JOIN campaigns ON campaigns.id = campaign_registrations.campaign_id
     WHERE campaign_registrations.user_id = ?
     ORDER BY campaigns.event_date DESC`,
    [userId]
  );
  return rows;
}

async function findCertificateData(userId) {
  const [userRows] = await db.query(
    `SELECT user_profiles.full_name, users.email
     FROM users
     LEFT JOIN user_profiles ON user_profiles.user_id = users.id
     WHERE users.id = ?
     LIMIT 1`,
    [userId]
  );
  const [campaignRows] = await db.query(
    `SELECT campaigns.title, campaigns.event_date
     FROM campaign_registrations
     INNER JOIN campaigns ON campaigns.id = campaign_registrations.campaign_id
     WHERE campaign_registrations.user_id = ?
       AND campaign_registrations.status = 'attended'
     ORDER BY campaigns.event_date DESC`,
    [userId]
  );
  return {
    person: userRows[0] || null,
    campaigns: campaignRows,
  };
}

module.exports = {
  findVolunteerByUserId,
  registerVolunteer,
  updateVolunteer,
  findManagedVolunteers,
  findVolunteerById,
  updateApproval,
  findCampaignHistory,
  findCertificateData,
};
