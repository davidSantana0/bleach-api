import pool from "../Database.js";

export async function createBankai(
  name,
  activation_command,
  description,
  zanpakutou_id
) {
  const result = await pool.query(
    `
      INSERT INTO bankai
          (name, activation_command, description, zanpakutou_id)
      VALUES
          ($1, $2, $3, $4)
      RETURNING *;
    `,
    [name, activation_command, description, zanpakutou_id]
  );
  return result.rows[0];
}

export async function getAllBankai() {
  const result = await pool.query(
    `
             SELECT
                b.id AS id,
                b.name AS name,
                z.id AS zanpakutou_id,
                z.name AS zanpakutou,
                b.activation_command AS command,
                b.description AS description,
                c.name AS character
            FROM bankai b
            JOIN zanpakutou z ON z.id = b.zanpakutou_id
            JOIN characters c ON c.id = z.character_id
              ORDER BY
                b.id;
        `
  );
  return result.rows;
}

export async function getBankaiById(id) {   
      const result = await pool.query(
        `
             SELECT
                b.id AS id,
                b.name AS name,
                z.id AS zanpakutou_id,
                z.name AS zanpakutou,
                b.activation_command AS command,
                b.description AS description,
                c.name AS character
            FROM bankai b
            JOIN zanpakutou z ON z.id = b.zanpakutou_id
            JOIN characters c ON c.id = z.character_id
            WHERE b.id = $1
              ORDER BY
                b.id;
            `,[id]
    )
    return result.rows[0];
}

export async function updateBankai(data, id) {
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

  if (data.shikai_id !== undefined) {
    fields.push(`shikai_id = $${idx++}`);
    values.push(data.shikai_id);
  }

  if (fields.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id);
  const query = `UPDATE bankai SET ${fields.join(
    ", "
  )} WHERE id = $${idx} RETURNING *`;
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function deleteBankai(id) {
  const result = await pool.query(
    `
      DELETE
      FROM bankai
      WHERE id = $1
      RETURNING *;
    `,
    [id]
  );
  return result.rows[0];
}
