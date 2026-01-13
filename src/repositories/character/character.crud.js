import pool from "../Database.js";

export async function createCharacters(
  name,
  status, 
  clans_id, 
  gotei_id
) {
  const result = await pool.query(
    `
        INSERT INTO characters
            (name, status, clans_id, gotei_id)
        VALUES
            ($1, $2, $3, $4)
          RETURNING *
        `,[name, status, clans_id, gotei_id]
  );

  return result.rows[0];
}

export async function getAllCharacters(filters = {}) {
  let query = `
    SELECT
      c.id,
      c.name,
      c.status,
      g.name AS gotei_name,
      cl.name AS clan_name,
      COALESCE(
        json_agg(DISTINCT jsonb_build_object('id', r.id, 'name', r.name))
        FILTER (WHERE r.id IS NOT NULL), '[]'
      ) AS races
    FROM characters c
    LEFT JOIN gotei g ON c.gotei_id = g.id
    LEFT JOIN clans cl ON c.clans_id = cl.id
    LEFT JOIN character_races cr ON cr.character_id = c.id
    LEFT JOIN races r ON r.id = cr.races_id
  `;

  const conditions = [];
  const values = [];

  if (filters.raceId !== null && filters.raceId !== undefined) {
    values.push(filters.raceId);
    conditions.push(`
      EXISTS (
        SELECT 1
        FROM character_races cr2
        WHERE cr2.character_id = c.id
        AND cr2.races_id = $${values.length}
      )
    `);
  }

  if (filters.clansId !== null && filters.clansId !== undefined) {
    values.push(filters.clansId);
    conditions.push(`c.clans_id = $${values.length}`);
  }

  if (filters.goteiId !== null && filters.goteiId !== undefined) {
    values.push(filters.goteiId);
    conditions.push(`c.gotei_id = $${values.length}`);
  }

  if (conditions.length > 0) {
    query += ` WHERE ` + conditions.join(" AND ");
  }

  query += ` GROUP BY c.id, g.name, cl.name ORDER BY c.id`;

  const result = await pool.query(query, values);
  return result.rows;
}


export async function getCharactersById(id) {
  const result = await pool.query(
    `
    WITH races_agg AS (
      SELECT
          cr.character_id,
          json_agg(
              DISTINCT jsonb_build_object('id', r.id, 'name', r.name)
          ) AS races
      FROM character_races cr
      JOIN races r ON cr.races_id = r.id
      GROUP BY cr.character_id
    )
    SELECT json_build_object(
        'id', c.id,
        'name', c.name,
        'status', c.status,
        'clan', cl.name,
        'races', COALESCE(ra.races, '[]'::json),
        'gotei', json_build_object(
            'name', g.name,
            'number', g.gotei_number
        ),
        'zanpakutou', json_build_object(
            'id', z.id,
            'name', z.name,
            'description', z.definition,
            'shikai', json_build_object(
                'id', s.id,
                'command', s.activation_command,
                'description', s.description
            ),
            'bankai', json_build_object(
                'id', b.id,
                'name', b.name,
                'command', b.activation_command,
                'description', b.description
            )
        )
    ) AS character
    FROM characters c
    LEFT JOIN clans cl ON c.clans_id = cl.id
    LEFT JOIN races_agg ra ON ra.character_id = c.id
    LEFT JOIN gotei g ON c.gotei_id = g.id
    LEFT JOIN zanpakutou z ON z.character_id = c.id
    LEFT JOIN shikai s ON s.zanpakutou_id = z.id
    LEFT JOIN bankai b ON b.zanpakutou_id = z.id
    WHERE c.id = $1;
    `,
    [id]
  );

  return result.rows[0];
}

export async function updateCharacters(data, id) {
  const fields = [];
  const values = [];
  let idx = 1;

  if (data.name !== undefined) {
    fields.push(`name = $${idx++}`);
    values.push(data.name);
  }

  if (data.status !== undefined) {
    fields.push(`status = $${idx++}`);
    values.push(data.status);
  }

  if (data.clans_id !== undefined) {
    fields.push(`clans_id = $${idx++}`);
    values.push(data.clans_id);
  }

  if (data.gotei_id !== undefined) {
    fields.push(`gotei_id = $${idx++}`);
    values.push(data.gotei_id);
  }

  if (fields.length === 0) {
    throw new Error("No valid fields submitted for update.");
  }

  values.push(id);

  const query = `
    UPDATE characters
    SET ${fields.join(", ")}
    WHERE id = $${idx}
    RETURNING *
  `;

  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function deleteCharacters(id) {
  const result = await pool.query(
    `
        DELETE 
        FROM characters
          WHERE id = $1
        RETURNING *;
        `,[id]
  );
  return result.rows[0];
}
