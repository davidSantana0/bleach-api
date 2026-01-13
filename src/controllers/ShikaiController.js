import {
  createShikai,
  getAllShikai,
  getShikaiById,
  updateShikai,
  deleteShikai,
} from "../repositories/shikai/shikai.crud.js";
import {
  existsShikai,
  doubleShikai,
} from "../repositories/shikai/shikai.queries.js";
import successResponse from "../utils/successCodes/successResponse.js";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";

class shikaiController {
  async create(req, res) {
    try {
      const { activation_command, description, zanpakutou_id } = req.body;

      const exists = await doubleShikai(activation_command, description);

      if (exists) {
        return errorResponse(res, 409, ERROR.VALIDATION, MESSAGE.DUPLICATE);
      }
      if (!activation_command || !description || !zanpakutou_id) {
        return errorResponse(
          res,
          400,
          ERROR.VALIDATION,
          MESSAGE.REQUIRED_FIELD
        );
      }

      const shikai = await createShikai(
        activation_command,
        description,
        zanpakutou_id
      );

      return successResponse(res, 201, MESSAGE.CREATED, shikai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async index(req, res) {
    try {
      const shikai = await getAllShikai();

      return successResponse(res, 200, MESSAGE.SUCCESS, shikai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async show(req, res) {
    try {
      const shikai = await getShikaiById(req.id);

      if (!shikai) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      return successResponse(res, 200, MESSAGE.SUCCESS, shikai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async update(req, res) {
    try {
      const { activation_command, description, zanpakutou_id } = req.body;

      if (
        activation_command === undefined &&
        description === undefined &&
        zanpakutou_id === undefined
      ) {
        return errorResponse(res, 400, ERROR.VALIDATION, MESSAGE.EMPTY_UPDATE);
      }

      const exists = await existsShikai(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.INVALID_ID);
      }

      const shikai = await updateShikai(
        { activation_command, description, zanpakutou_id },
        req.id
      );

      return successResponse(res, 200, MESSAGE.UPDATED, shikai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async remove(req, res) {
    try {
      const exists = await existsShikai(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }
      const shikai = await deleteShikai(req.id);
      return successResponse(res, 200, MESSAGE.DELETED, shikai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
}

export default new shikaiController();
