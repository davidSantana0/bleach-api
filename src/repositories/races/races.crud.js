import pool from "../Database.js";

export async function createRaces(name) {
  const result = await pool.query(
    `   INSERT INTO races 
            (name) 
        VALUES 
            ($1) 
          RETURNING *
        `,[name]
  );
  return result.rows[0];
}

export async function getAllRaces() {
  const result = await pool.query(
    `  SELECT 
    r.id AS race_id,
    r.name AS race_name,
    COALESCE(
        json_agg(
            json_build_object(
                'id', ch.id,
                'name', ch.name
            )
        ) FILTER (WHERE ch.id IS NOT NULL),
        '[]'
        ) AS characters
      FROM races r
      LEFT JOIN characters ch ON ch.race_id = r.id
      GROUP BY r.id, r.name
      ORDER BY r.id, r.name;
      `
  );

  return result.rows;
}

export async function getRacesById(id) {
  const result = await pool.query(
    `
        SELECT 
          r.id AS race_id,
          r.name AS race_name
        FROM races r
        WHERE r.id = $1
        ORDER BY 
          r.id, 
          r.name;`,
           [id]);

  return result.rows[0];
}

export async function updateRaces(name, id) {
  const result = await pool.query(
    `
        UPDATE races
        SET name = $1
        WHERE id = $2 
         RETURNING *`,
          [name, id]
  );
  return result.rows[0];
}

export async function deleteRaces(id) {
  const result = await pool.query(
    `
        DELETE FROM races 
          WHERE id = $1
        RETURNING *`,
        [id]
  );

  return result.rows[0];
}

export async function getRacesByCharacterId(characterId) {
  const result = await pool.query(
    `
    SELECT r.id, r.name
    FROM races r
    INNER JOIN character_races cr ON cr.races_id = r.id
    WHERE cr.character_id = $1
    `,
    [characterId]
  );

  return result.rows;
}

export async function getRacesByIds(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const result = await pool.query(
    `SELECT id, name FROM races WHERE id = ANY($1::int[])`,
    [ids]
  );
  return result.rows;
}
