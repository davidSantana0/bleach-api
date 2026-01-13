import { Router } from "express";
import racesController from "../controllers/RacesController.js";
import validateId from "../middleware/validateId.js";
import authJWT from "../middleware/authJWT.js";
import authorize from "../middleware/authorize.js";

const routes = Router();

// Public routes
routes.get("/", racesController.index);
routes.get("/:id", validateId, racesController.show);

// Protected routes
routes.post(
  "/",
  authJWT,
  authorize(["admin"]),
  racesController.create
);

routes.put(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  racesController.update
);

routes.delete(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  racesController.remove
);

export default routes;
