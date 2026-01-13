import { Router } from "express";
import zanpakutoController from "../controllers/ZanpakutoController.js";
import validateId from "../middleware/validateId.js";
import authJWT from "../middleware/authJWT.js";
import authorize from "../middleware/authorize.js";

const routes = Router();

// Public routes
routes.get("/", zanpakutoController.index);
routes.get("/:id", validateId, zanpakutoController.show);

// Protected routes
routes.post(
  "/",
  authJWT,
  authorize(["admin"]),
  zanpakutoController.create
);

routes.put(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  zanpakutoController.update
);

routes.delete(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  zanpakutoController.remove
);

export default routes;
