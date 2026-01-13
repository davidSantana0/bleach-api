import pool from "../Database.js";

export async function createShikai(
  activation_command,
  description,
  zanpakutou_id
) {
  const result = await pool.query(
    `
        INSERT INTO shikai 
            (activation_command, description, zanpakutou_id)
        VALUES 
            ($1,$2,$3)
          RETURNING *;
        `,[activation_command, description, zanpakutou_id]
  );
  return result.rows[0];
}

export async function getAllShikai() {
  const result = await pool.query(
    `
      SELECT 
          s.id AS shikai_id,
          c.name AS character_name,
          z.name AS zanpakutou_name,
          s.activation_command,
          s.description
      FROM shikai s
      JOIN zanpakutou z ON z.id = s.zanpakutou_id
      JOIN characters c ON c.id = z.character_id
        ORDER BY 
          s.id,
          c.name,
          z.name;
        `
  );

  return result.rows;
}

export async function getShikaiById(id) {
  const result = await pool.query(
    `
       SELECT 
          s.id AS shikai_id,
          c.name AS character_name,
          z.name AS zanpakutou_name,
          s.activation_command,
          s.description
      FROM shikai s
      JOIN zanpakutou z ON z.id = s.zanpakutou_id
      JOIN characters c ON c.id = z.character_id
      WHERE s.id = $1
        ORDER BY 
          s.id,
          c.name,
          z.name;
        `,[id]
  );
  return result.rows[0];
}

export async function updateShikai(data, id) {
  const fields = [];
  const values = [];
  let idx = 1;


  if (data.activation_command !== undefined) {
    fields.push(`activation_command = $${idx++}`);
    values.push(data.activation_command);
  }

  if (data.description !== undefined) {
    fields.push(`description = $${idx++}`);
    values.push(data.description);
  }

  if (fields.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id);
  const query = `UPDATE shikai SET ${fields.join(", ")} WHERE id = $${idx} RETURNING *`;
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function deleteShikai(id) {
  const result = await pool.query(
    `
        DELETE
        FROM shikai
          WHERE id = $1
        RETURNING *
        `,[id]
  );
  return result.rows[0];
}
