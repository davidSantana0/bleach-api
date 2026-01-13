import pool from "../Database.js";

export async function createGotei(
  name,
  gotei_number
) {
  const result = await pool.query(
    `
        INSERT INTO gotei
          (name, gotei_number) 
        VALUES
            ($1, $2) 
          RETURNING *
        `,
    [name, gotei_number]
  );
  return result.rows[0];
}

export async function getAllGotei() {
  const result = await pool.query(
    `   SELECT g.id AS gotei_id,
            g.name AS gotei_name,
            ch.id AS character_id,
            ch.name AS character_name
        FROM gotei g
        LEFT JOIN characters ch ON ch.gotei_id = g.id;`
  );
  return result.rows;
}

export async function getGoteiById(id) {
  const result = await pool.query(
    `
       SELECT 
          g.id AS gotei_id,
          g.name AS gotei_name,
          g.gotei_number,
        COALESCE(
        ARRAY_AGG(ch.name) FILTER (WHERE ch.name IS NOT NULL), 
        '{}'
          ) AS characters
      FROM gotei g
      LEFT JOIN characters ch ON ch.gotei_id = g.id
      WHERE g.id = $1
      GROUP BY g.id, g.name, g.gotei_number
      ORDER BY g.id, g.name;
      `,
    [id]
  );
  return result.rows[0];
}

export async function updateGotei(name, gotei_number, id) {
  const fields = [];
  const values = [];
  let idx = 1;

  if (data.name !== undefined) {
    fields.push(`name = $${idx++}`);
    values.push(data.name);
  }

  if (data.gotei_number !== undefined) {
    fields.push(`gotei_number = $${idx++}`);
    values.push(data.gotei_number);
  }

  if (fields.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id);
  const query = `UPDATE gotei SET ${fields.join(
    ", "
  )} WHERE id = $${idx} RETURNING *`;
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function deletedGotei(id) {
  const result = await pool.query(
    `DELETE 
     FROM gotei 
      WHERE id = $1 
    RETURNING *`,
    [id]
  );

  return result.rows[0];
}
