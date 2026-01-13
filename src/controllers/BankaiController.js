import {
  createBankai,
  getAllBankai,
  getBankaiById,
  updateBankai,
  deleteBankai,
} from "../repositories/bankai/bankai.crud.js";
import {
  existsBankai,
  doubleBankai,
} from "../repositories/bankai/bankai.queries.js";
import successResponse from "../utils/successCodes/successResponse.js";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";

class bankaiController {
  async create(req, res) {
    try {
      const { name, activation_command, description, zanpakutou_id } = req.body;

      const exists = await doubleBankai(
        name,
        activation_command,
        description,
        zanpakutou_id
      );

      if (exists) {
        return errorResponse(res, 409, ERROR.VALIDATION, MESSAGE.DUPLICATE);
      }

      if (!name || !activation_command || !description || !zanpakutou_id) {
        return errorResponse(
          res,
          400,
          ERROR.VALIDATION,
          MESSAGE.REQUIRED_FIELD
        );
      }

      const bankai = await createBankai(
        name,
        activation_command,
        description,
        zanpakutou_id
      );

      return successResponse(res, 201, MESSAGE.CREATED, bankai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async index(req, res) {
    try {
      const bankai = await getAllBankai();
      return successResponse(res, 200, MESSAGE.SUCCESS, bankai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async show(req, res) {
    try {
      const bankai = await getBankaiById(req.id);

      if (!bankai) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      return successResponse(res, 200, MESSAGE.SUCCESS, bankai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async update(req, res) {
    try {
      const { name, activation_command, description, zanpakutou_id } = req.body;

      if (
        name === undefined &&
        activation_command === undefined &&
        description === undefined &&
        zanpakutou_id === undefined
      ) {
        return errorResponse(res, 400, ERROR.VALIDATION, MESSAGE.EMPTY_UPDATE);
      }

      const exists = await existsBankai(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.INVALID_ID);
      }

      const bankai = await updateBankai(
        { name, activation_command, description, zanpakutou_id },
        req.id
      );

      return successResponse(res, 200, MESSAGE.UPDATED, bankai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }

  async remove(req, res) {
    try {
      const exists = await existsBankai(req.id);
      if (!exists) {
        return errorResponse(res, 404, ERROR.NOT_FOUND, MESSAGE.NOT_FOUND);
      }

      const bankai = await deleteBankai(req.id);
      return successResponse(res, 200, MESSAGE.DELETED, bankai);
    } catch (err) {
      console.error(err);
      return errorResponse(res, 500, ERROR.SERVER, MESSAGE.SERVER_ERROR);
    }
  }
}

export default new bankaiController();
