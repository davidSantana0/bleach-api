import pool from "../Database.js";

export async function insertCharacterRaces(characterId, races) {
  if (!Array.isArray(races) || races.length === 0) return;

  const queries = races.map(raceId =>
    pool.query(
      `INSERT INTO character_races (character_id, races_id) VALUES ($1, $2)`,
      [characterId, raceId]
    )
  );

  await Promise.all(queries);
}


export async function deleteCharacterRaces(characterId) {
  await pool.query(
    `
    DELETE FROM character_races
    WHERE character_id = $1
    `,
    [characterId]
  );
}
