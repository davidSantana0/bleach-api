import errorResponse from "../utils/errorCodes/errorResponse.js";
import ERROR from "../utils/errorCodes/common.js";
import MESSAGE from "../utils/messages.js";

export default function authorize(roles = []) {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return errorResponse(
        res,
        401,
        ERROR.UNAUTHORIZED,
        MESSAGE.UNAUTHORIZED
      );
    }

    if (!roles.includes(req.user.role)) {
      return errorResponse(
        res,
        403,
        ERROR.FORBIDDEN,
        MESSAGE.FORBIDDEN
      );
    }

    next();
  };
}
