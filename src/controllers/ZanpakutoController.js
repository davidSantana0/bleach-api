import {
  createZanpakutou,
  getAllZanpakutou,
  getZanpakutouById,
  updateZanpakutou,
  deleteZanpakutou,
} from "../repositories/zanpakuto/zanpakuto.crud.js";
import {
  doubleZanpakutou,
  existsZanpakutou,
} from "../repositories/zanpakuto/zanpakuto.queries.js";
import successResponse from "../utils/successCodes/successResponse.js";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";

class zanpakutoController {
  async create(req, res) {
    try {
      const { character_id, name, definition } = req.body;

      const exists = await doubleZanpakutou(name);

      if (exists) {
        return errorResponse(res, 409, ERROR.VALIDATION, MESSAGE.DUPLICATE);
      }

      if (!character_id || !name || !definition) {
        return errorResponse(
          res,
          400,
          ERROR.VALIDATION,
          MESSAGE.REQUIRED_FIELD
        );
      }

      const zanpakutou = await createZanpakutou(
        character_id,
        name,
        definition
      );

      return successResponse(res, 201, MESSAGE.CREATED, zanpakutou);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async index(req, res) {
    try {
      const zanpakutou = await getAllZanpakutou();

      return successResponse(res, 200, MESSAGE.SUCCESS, zanpakutou);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async show(req, res) {
    try {
      const zanpakutou = await getZanpakutouById(req.id);
      if (!zanpakutou) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      return successResponse(res, 200, MESSAGE.SUCCESS, zanpakutou);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async update(req, res) {
    try {
      const { name, definition } = req.body;

      if (name === undefined && 
          definition === undefined
        ) {
          return errorResponse(res, 400, ERROR.VALIDATION, MESSAGE.EMPTY_UPDATE);
      }

      const exists = await existsZanpakutou(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.INVALID_ID);
      }

      const zanpakutou = await updateZanpakutou({ name, definition }, req.id);

      return successResponse(res, 200, MESSAGE.UPDATED, zanpakutou);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async remove(req, res) {
    try {
      const exists = await existsZanpakutou(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }
      const zanpakutou = await deleteZanpakutou(req.id);
      return successResponse(res, 200, MESSAGE.DELETED, zanpakutou);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
}

export default new zanpakutoController();
