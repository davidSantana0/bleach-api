import pool from "../Database.js";

export async function doubleBankai(name) {
        const result = await pool.query(
        `
        SELECT name 
        FROM bankai
        WHERE name = $1;
        `,[name]
    )
    return result.rows[0];
}

export async function existsBankai(id) {
     const result = await pool.query(
        `
        SELECT id 
        FROM bankai
         WHERE id = $1;
        `  ,[id]
    )
    return result.rows[0];
}