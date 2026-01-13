import {
  createRaces,
  getAllRaces,
  getRacesById,
  updateRaces,
  deleteRaces,
} from "../repositories/races/races.crud.js";
import {
  existsRaces,
  doubleRaces,
} from "../repositories/races/races.queries.js";
import successResponse from "../utils/successCodes/successResponse.js";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";

class racesController {
  async create(req, res) {
    try {
      const { name } = req.body;

      const exists = await doubleRaces(name);

      if (exists) {
        return errorResponse(res, 409, ERROR.VALIDATION, MESSAGE.DUPLICATE);
      }

      if (!name) {
        return errorResponse(
          res,
          400,
          ERROR.VALIDATION,
          MESSAGE.REQUIRED_FIELD
        );
      }

      const races = await createRaces(name);

      return successResponse(res, 201, MESSAGE.CREATED, races);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async index(req, res) {
    try {
      const races = await getAllRaces();

      return successResponse(res, 200, MESSAGE.SUCCESS, races);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async show(req, res) {
    try {
      const races = await getRacesById(req.id);
      if (!races) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      return successResponse(res, 200, MESSAGE.SUCCESS, races);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async update(req, res) {
    try {
      const { name } = req.body;

      if (!name) {
        return errorResponse(res, 400, ERROR.VALIDATION, MESSAGE.EMPTY_UPDATE);
      }

      const exists = await existsRaces(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.INVALID_ID);
      }

      const races = await updateRaces({name}, req.id);

      return successResponse(res, 200, MESSAGE.UPDATED, races);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async remove(req, res) {
    try {
      const exists = existsRaces(req.id)
      if (!exists) {
        errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }
      
      const races = await deleteRaces(req.id);
      return successResponse(res, 200, MESSAGE.DELETED, races);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
}
export default new racesController();
