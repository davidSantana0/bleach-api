import {
  createClans,
  getAllClans,
  getClansById,
  updateClans,
  deleteClans,
} from "../repositories/clans/clans.crud.js";
import {
  doubleClans,
  existsClans,
} from "../repositories/clans/clans.queries.js";
import successResponse from "../utils/successCodes/successResponse.js";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";

class clanController {
  async create(req, res) {
    try {
      const { name } = req.body;
      const exists = await doubleClans(name);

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

      const clans = await createClans(name);

      return successResponse(res, 201, MESSAGE.CREATED, clans);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async index(req, res) {
    try {
      const clans = await getAllClans();

      return successResponse(res, 200, MESSAGE.SUCCESS, clans);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async show(req, res) {
    try {

      const clans = await getClansById(req.id);

      if (!clans) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      return successResponse(res, 200, MESSAGE.SUCCESS, clans);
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

      const exists = await existsClans(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.INVALID_ID);
      }

      const clans = await updateClans({name}, req.id);

      return successResponse(res, 200, MESSAGE.UPDATED, clans);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async remove(req, res) {
    try {
      const exists = await existsClans(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }
      const clans = await deleteClans(req.id);
      return successResponse(res, 200, MESSAGE.DELETED, clans);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
}

export default new clanController();
