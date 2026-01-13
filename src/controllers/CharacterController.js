import {
  createCharacters,
  getAllCharacters,
  getCharactersById,
  updateCharacters,
  deleteCharacters,
} from "../repositories/character/character.crud.js";
import {
  existsCharacters,
  doubleCharacters,
} from "../repositories/character/character.queries.js";
import {
  insertCharacterRaces,
  deleteCharacterRaces,
} from "../repositories/character/character_races.repository.js";
import { getGoteiById } from "../repositories/gotei/gotei.crud.js";
import { getClansById } from "../repositories/clans/clans.crud.js";
import {
  getRacesByIds,
  getRacesByCharacterId,
} from "../repositories/races/races.crud.js";
import successResponse from "../utils/successCodes/successResponse.js";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";

class characterController {
  async create(req, res) {
    try {
      const { name, status, clans_id, gotei_id, races } = req.body;

      const exists = await doubleCharacters(name);
      if (exists) {
        return errorResponse(res, 409, ERROR.VALIDATION, MESSAGE.DUPLICATE);
      }

      if (!name || !status || !clans_id || !gotei_id) {
        return errorResponse(
          res,
          400,
          ERROR.VALIDATION,
          MESSAGE.REQUIRED_FIELD
        );
      }

      const character = await createCharacters(
        name,
        status,
        clans_id,
        gotei_id
      );

      if (Array.isArray(races) && races.length > 0) {
        await insertCharacterRaces(character.id, races);
      }

      const gotei = await getGoteiById(gotei_id);
      const clan = await getClansById(clans_id);

      let racesData = [];
      if (Array.isArray(races) && races.length > 0) {
        racesData = await getRacesByIds(races);
      }

      const responseData = {
        id: character.id,
        name: character.name,
        status: character.status,
        gotei: gotei?.name || null,
        clan: clan?.name || null,
        races: racesData.map((r) => ({ id: r.id, name: r.name })),
      };

      return successResponse(res, 201, MESSAGE.CREATED, responseData);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async index(req, res) {
    try {
      const filter = {
        raceId: req.query.raceId ? Number(req.query.raceId) : null,
        clansId: req.query.clansId ? Number(req.query.clansId) : null,
        goteiId: req.query.goteiId ? Number(req.query.goteiId) : null,
      };

      const characters = await getAllCharacters(filter);

      return successResponse(res, 200, MESSAGE.SUCCESS, characters);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async show(req, res) {
    try {
      const characters = await getCharactersById(req.id);
      if (!characters) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      return successResponse(res, 200, MESSAGE.SUCCESS, characters);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async update(req, res) {
    try {
      const { name, status, clans_id, gotei_id, races } = req.body;

      if (
        name === undefined &&
        status === undefined &&
        clans_id === undefined &&
        gotei_id === undefined &&
        races === undefined
      ) {
        return errorResponse(res, 400, ERROR.VALIDATION, MESSAGE.EMPTY_UPDATE);
      }

      const exists = await existsCharacters(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.INVALID_ID);
      }

      const character = await updateCharacters(
        { name, status, clans_id, gotei_id },
        req.id
      );

      if (Array.isArray(races)) {
        await deleteCharacterRaces(req.id);
        if (races.length > 0) {
          await insertCharacterRaces(req.id, races);
        }
      }

      const gotei = await getGoteiById(character.gotei_id);
      const clan = await getClansById(character.clans_id);
      const racesData = await getRacesByCharacterId(req.id);

      const responseData = {
        id: character.id,
        name: character.name,
        status: character.status,
        gotei: gotei?.name || null,
        clan: clan?.name || null,
        races: racesData.map((r) => ({ id: r.id, name: r.name })),
      };

      return successResponse(res, 200, MESSAGE.UPDATED, responseData);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async remove(req, res) {
    try {
      const exists = await existsCharacters(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      const racesFromDb = await getRacesByCharacterId(req.id);
      await deleteCharacterRaces(req.id);

      const character = await deleteCharacters(req.id);

      const gotei = await getGoteiById(character.gotei_id);
      const clan = await getClansById(character.clans_id);

      const responseData = {
        id: character.id,
        name: character.name,
        status: character.status,
        gotei: gotei?.name || null,
        clan: clan?.name || null,
        races: racesFromDb.map((r) => ({ id: r.id, name: r.name })),
      };

      return successResponse(res, 200, MESSAGE.DELETED, responseData);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
}

export default new characterController();
