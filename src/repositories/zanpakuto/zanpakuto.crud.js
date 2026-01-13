import pool from "../Database.js";

export async function createZanpakutou(
  character_id, 
  name, 
  definition
) {
  const result = await pool.query(
    `
          INSERT INTO zanpakutou 
            (character_id, name, definition)
          VALUES
            ($1,$2,$3)
           RETURNING *
        `,[character_id, name, definition]
  );
  return result.rows[0];
}

export async function getAllZanpakutou() {
  const result = await pool.query(
    `
          SELECT 
            z.id AS zanpakutou_id,
            c.name AS character_name,
            z.name AS zanpakutou_name,
            z.definition
          FROM zanpakutou z
          JOIN characters c ON c.id = z.character_id
          ORDER BY 
            z.id,
            c.name,
            z.name;
        `
  );
  return result.rows;
}

export async function getZanpakutouById(id) {
  const result = await pool.query(
    `
          SELECT 
            z.id AS zanpakutou_id,
            c.name AS character_name,
            z.name AS zanpakutou_name,
            z.definition
          FROM zanpakutou z
          JOIN characters c ON c.id = z.character_id
          WHERE z.id = $1
          ORDER BY 
            z.id,
            c.name,
            z.name;
            `,[id]
  );
  return result.rows[0];
}

export async function updateZanpakutou(data, id) {
  const fields = [];
  const values = [];
  let idx = 1;

  if (data.name !== undefined) {
    fields.push(`name = $${idx++}`);
    values.push(data.name);
  }

  if (data.definition !== undefined) {
    fields.push(`definition = $${idx++}`);
    values.push(data.definition);
  }

  if (fields.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id);
  const query = `UPDATE zanpakutou SET ${fields.join(
    ", "
  )} WHERE id = $${idx} RETURNING *`;
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function deleteZanpakutou(id) {
  const result = await pool.query(
    `
        DELETE
        FROM zanpakutou
        WHERE id = $1
        RETURNING *;
        `,
    [id]
  );
  return result.rows[0];
}
