import { Router } from "express";
import shikaiController from "../controllers/ShikaiController.js";
import validateId from "../middleware/validateId.js";
import authJWT from "../middleware/authJWT.js";
import authorize from "../middleware/authorize.js";

const routes = Router();

// Public routes
routes.get("/", shikaiController.index);
routes.get("/:id", validateId, shikaiController.show);

// Protected routes
routes.post(
  "/",
  authJWT,
  authorize(["admin"]),
  shikaiController.create
);

routes.put(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  shikaiController.update
);

routes.delete(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  shikaiController.remove
);

export default routes;
