import pool from "../Database.js";

export async function doubleCharacters(name) {
    const result = await pool.query(
        `
            SELECT name 
            FROM characters
              WHERE name = $1
        `       ,[name]
    );
    return result.rowCount > 0;
}

export async function findCharacters(filters = {}) {
    let query = `
    SELECT
      c.id,
      c.name,
      c.status,
      g.name AS gotei_name,
      cl.name AS clan_name,
      r.name AS race_name
    FROM characters c
    LEFT JOIN gotei g ON c.gotei_id = g.id
    LEFT JOIN clans cl ON c.clans_id = cl.id
    LEFT JOIN races r ON c.race_id = r.id
  `;

  const conditions = [];
  const values = [];

  if (filters.raceId) {
    values.push(filters.raceId);
    conditions.push(`c.race_id = $${values.length}`);
  }

  if (filters.clansId) {
    values.push(filters.clansId);
    conditions.push(`c.clans_id = $${values.length}`);
  }

  if (filters.goteiId) {
    values.push(filters.goteiId);
    conditions.push(`c.gotei_id = $${values.length}`);
  }

  if (conditions.length > 0) {
    query += ` WHERE ` + conditions.join(" AND ");
  }

  query += ` ORDER BY c.id`;

  const result = await pool.query(query, values);
  return result.rows;
}

export async function existsCharacters(id) {
    const result = await pool.query(
        `
        SELECT id 
        FROM characters
          WHERE id = $1
        `   ,[id]
    );

    return result.rows[0];
}

