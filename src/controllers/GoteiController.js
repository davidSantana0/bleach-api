import {
  createGotei,
  getAllGotei,
  getGoteiById,
  updateGotei,
  deletedGotei,
} from "../repositories/gotei/gotei.crud.js";
import {
  doubleGotei,
  existsGotei,
} from "../repositories/gotei/gotei.queries.js";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";
import successResponse from "../utils/successCodes/successResponse.js";

class goteiController {
  // Create divisions.
  async create(req, res) {
    try {
      const { name, gotei_number } = req.body;

      const exists = await doubleGotei(name, gotei_number);

      if (exists) {
        return errorResponse(res, 409, ERROR.VALIDATION, MESSAGE.DUPLICATE);
      }

      if (!name || !gotei_number) {
        return errorResponse(
          res,
          400,
          ERROR.VALIDATION,
          MESSAGE.REQUIRED_FIELD
        );
      }

      const gotei = await createGotei(name, gotei_number);

      return successResponse(res, 201, MESSAGE.CREATED, gotei);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
  // Get all divisions.
  async index(req, res) {
    try {
      const gotei = await getAllGotei();

      return successResponse(res, 200, MESSAGE.SUCCESS, gotei);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
  // Get division by ID
  async show(req, res) {
    try {
      const gotei = await getGoteiById(req.id);

      if (!gotei) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      return successResponse(res, 200, MESSAGE.SUCCESS, gotei);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
  // Update division
  async update(req, res) {
    try {
      const { name, gotei_number } = req.body;

      if (name === undefined || gotei_number === undefined) {
        return errorResponse(res, 400, ERROR.VALIDATION, MESSAGE.EMPTY_UPDATE);
      }

      const exists = await existsGotei(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.INVALID_ID);
      }

      const gotei = await updateGotei({ name, gotei_number }, req.id);

      return successResponse(res, 200, MESSAGE.UPDATED, gotei);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
  // Delete division
  async remove(req, res) {
    try {
      const exists = await existsGotei(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }
      const gotei = await deletedGotei(req.id);

      return successResponse(res, 200, MESSAGE.DELETED, gotei);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
}

export default new goteiController();
