import { Router } from "express";
import characterController from "../controllers/CharacterController.js";
import validateId from "../middleware/validateId.js";
import authJWT from "../middleware/authJWT.js";
import authorize from "../middleware/authorize.js";

const routes = Router();

// Public routes
routes.get("/", characterController.index);
routes.get("/:id", validateId, characterController.show);

// Protected routes
routes.post(
  "/",
  authJWT,
  authorize(["admin"]),
  characterController.create
);

routes.put(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  characterController.update
);

routes.delete(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  characterController.remove
);

export default routes;
