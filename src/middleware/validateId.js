import ERROR from "../utils/errorCodes/common.js";
import errorResponse from "../utils/errorCodes/errorResponse.js";
import MESSAGE from "../utils/messages.js";

export default function validateId(req, res, next) {
  const id = Number(req.params.id);
  if (isNaN(id) || id <=0) {
    return errorResponse(
        res,
        404,
        ERROR.NOT_FOUND,
        MESSAGE.INVALID_ID
    );
  }
  req.id = id; 
  next();
}
