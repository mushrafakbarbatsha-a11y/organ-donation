const db = require("../config/db");

async function findCampaigns({ search, status, city, state, page, limit }) {
  const conditions = [];
  const values = [];

  if (search) {
    conditions.push("(title LIKE ? OR description LIKE ?)");
    values.push(`%${search}%`, `%${search}%`);
  }

  if (status) {
    conditions.push("status = ?");
    values.push(status);
  }

  if (city) {
    conditions.push("city = ?");
    values.push(city);
  }

  if (state) {
    conditions.push("state = ?");
    values.push(state);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const offset = (page - 1) * limit;

  const [countRows] = await db.query(
    `SELECT COUNT(*) AS total FROM campaigns ${whereClause}`,
    values
  );
  const [rows] = await db.query(
    `SELECT id, title, slug, description, event_date, location, city,
            state, status, capacity, created_at
     FROM campaigns
     ${whereClause}
     ORDER BY event_date ASC
     LIMIT ? OFFSET ?`,
    [...values, limit, offset]
  );

  return {
    campaigns: rows,
    pagination: {
      page,
      limit,
      total: countRows[0].total,
      totalPages: Math.ceil(countRows[0].total / limit),
    },
  };
}

async function findCampaignBySlug(slug) {
  const [rows] = await db.query(
    `SELECT id, title, slug, description, event_date, location, city,
            state, status, capacity, created_at, updated_at
     FROM campaigns
     WHERE slug = ? AND status IN ('published', 'completed')
     LIMIT 1`,
    [slug]
  );
  return rows[0] || null;
}

async function findCampaignById(id) {
  const [rows] = await db.query(
    `SELECT id, created_by, title, slug, description, event_date, location,
            city, state, status, capacity, created_at, updated_at
     FROM campaigns
     WHERE id = ?
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

async function createCampaign(campaign) {
  const [result] = await db.execute(
    `INSERT INTO campaigns
       (created_by, title, slug, description, event_date, location, city,
        state, status, capacity)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      campaign.createdBy,
      campaign.title,
      campaign.slug,
      campaign.description,
      campaign.eventDate,
      campaign.location,
      campaign.city,
      campaign.state,
      campaign.status,
      campaign.capacity,
    ]
  );
  return result.insertId;
}

async function updateCampaign({ id, userId, role, campaign }) {
  const ownershipClause = role === "platform_admin" ? "" : "AND created_by = ?";
  const fields = [];
  const values = [];

  const fieldMap = {
    title: "title",
    description: "description",
    eventDate: "event_date",
    location: "location",
    city: "city",
    state: "state",
    status: "status",
    capacity: "capacity",
  };

  Object.entries(fieldMap).forEach(([key, column]) => {
    if (campaign[key] !== undefined) {
      fields.push(`${column} = ?`);
      values.push(campaign[key]);
    }
  });

  if (fields.length === 0) {
    return false;
  }

  values.push(id);

  if (role !== "platform_admin") {
    values.push(userId);
  }

  const [result] = await db.execute(
    `UPDATE campaigns SET ${fields.join(", ")}
     WHERE id = ? ${ownershipClause}`,
    values
  );
  return result.affectedRows > 0;
}

async function deleteCampaign({ id, userId, role }) {
  const ownershipClause = role === "platform_admin" ? "" : "AND created_by = ?";
  const values = role === "platform_admin" ? [id] : [id, userId];
  const [result] = await db.execute(
    `DELETE FROM campaigns WHERE id = ? ${ownershipClause}`,
    values
  );
  return result.affectedRows > 0;
}

async function findManagedCampaigns({ userId, role }) {
  const ownershipClause =
    role === "platform_admin" ? "" : "WHERE created_by = ?";
  const values = role === "platform_admin" ? [] : [userId];
  const [rows] = await db.query(
    `SELECT id, title, slug, description, event_date, location, city, state,
            status, capacity, created_at
     FROM campaigns
     ${ownershipClause}
     ORDER BY event_date DESC`,
    values
  );
  return rows;
}

async function findRegistration({ campaignId, userId }) {
  const [rows] = await db.query(
    `SELECT id, status
     FROM campaign_registrations
     WHERE campaign_id = ? AND user_id = ?
     LIMIT 1`,
    [campaignId, userId]
  );
  return rows[0] || null;
}

async function registerForCampaign({ campaignId, userId }) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();
    const [campaignRows] = await connection.execute(
      `SELECT status, capacity
       FROM campaigns
       WHERE id = ?
       LIMIT 1
       FOR UPDATE`,
      [campaignId]
    );
    const campaign = campaignRows[0];

    if (!campaign || campaign.status !== "published") {
      await connection.rollback();
      return { reason: "unavailable" };
    }

    const [registrationRows] = await connection.execute(
      `SELECT id
       FROM campaign_registrations
       WHERE campaign_id = ? AND user_id = ?
       LIMIT 1`,
      [campaignId, userId]
    );

    if (registrationRows.length > 0) {
      await connection.rollback();
      return { reason: "duplicate" };
    }

    const [countRows] = await connection.execute(
      `SELECT COUNT(*) AS total
       FROM campaign_registrations
       WHERE campaign_id = ? AND status != 'cancelled'`,
      [campaignId]
    );

    if (
      campaign.capacity !== null &&
      countRows[0].total >= campaign.capacity
    ) {
      await connection.rollback();
      return { reason: "capacity" };
    }

    await connection.execute(
      `INSERT INTO campaign_registrations
         (campaign_id, user_id, status)
       VALUES (?, ?, 'confirmed')`,
      [campaignId, userId]
    );
    await connection.commit();
    return { reason: null };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function cancelRegistration({ campaignId, userId }) {
  const [result] = await db.execute(
    `UPDATE campaign_registrations
     SET status = 'cancelled'
     WHERE campaign_id = ? AND user_id = ? AND status != 'cancelled'`,
    [campaignId, userId]
  );
  return result.affectedRows > 0;
}

async function getAnalytics(campaignId) {
  const [rows] = await db.query(
    `SELECT status, COUNT(*) AS total
     FROM campaign_registrations
     WHERE campaign_id = ?
     GROUP BY status`,
    [campaignId]
  );

  const statusCounts = {
    pending: 0,
    confirmed: 0,
    cancelled: 0,
    attended: 0,
  };

  rows.forEach((row) => {
    statusCounts[row.status] = row.total;
  });

  return {
    total: Object.values(statusCounts).reduce((sum, value) => sum + value, 0),
    statusCounts,
  };
}

module.exports = {
  findCampaigns,
  findCampaignBySlug,
  findCampaignById,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  findManagedCampaigns,
  findRegistration,
  registerForCampaign,
  cancelRegistration,
  getAnalytics,
};
