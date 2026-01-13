import { Router } from "express";
import clanController from "../controllers/ClanController.js";
import validateId from "../middleware/validateId.js";
import authJWT from "../middleware/authJWT.js";
import authorize from "../middleware/authorize.js";

const routes = Router();

// Public routes
routes.get("/", clanController.index);
routes.get("/:id", validateId, clanController.show);

// Protected routes
routes.post(
  "/",
  authJWT,
  authorize(["admin"]),
  clanController.create
);

routes.put(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  clanController.update
);

routes.delete(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  clanController.remove
);

export default routes;
