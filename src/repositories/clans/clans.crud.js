import pool from "../Database.js";

export async function createClans(name) {
  const result = await pool.query(
    `   INSERT INTO clans 
            (name)
        VALUES 
            ($1) 
          RETURNING *
        `,[name]
  );
  return result.rows[0];
}

export async function getAllClans() {
  const result = await pool.query(
    `   SELECT
            c.id   AS id,
            c.name AS name,
      COALESCE(
          json_agg(
            json_build_object(
                'id', ch.id,
                'name', ch.name
            )
          ) FILTER (WHERE ch.id IS NOT NULL),
            '[]'
        ) AS characters
          FROM clans c
          LEFT JOIN characters ch ON ch.clans_id = c.id
          GROUP BY c.id, c.name
          ORDER BY c.name;
`
  );
  return result.rows;
}

export async function getClansById(id) {
  const result = await pool.query(
    `SELECT *
         FROM clans
         WHERE id = $1
        `,
    [id]
  );

  return result.rows[0];
}

export async function updateClans(name, id) {
  const result = await pool.query(
    `UPDATE clans
         SET name = $1
         WHERE id = $2
         RETURNING *
        `,
    [name, id]
  );

  return result.rows[0];
}

export async function deleteClans(id) {
  const result = await pool.query(
    `DELETE FROM clans
         WHERE id = $1
         RETURNING *
        `,
    [id]
  );

  return result.rows[0];
}
