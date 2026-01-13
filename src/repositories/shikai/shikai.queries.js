import pool from "../Database.js";

export async function doubleShikai(activation_command, description) {
  const result = await pool.query(
    `
    SELECT activation_command, description
    FROM shikai
    WHERE activation_command = $1
      AND description = $2
    `,
    [activation_command, description]
  );

  return result.rows[0];
}

export async function existsShikai(id) {
  const result = await pool.query(
    `
        SELECT id 
        FROM shikai
         WHERE id = $1;
        `,
    [id]
  );
  return result.rows[0];
}
