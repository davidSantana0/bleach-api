import { Router } from "express";
import goteiController from "../controllers/GoteiController.js";
import validateId from "../middleware/validateId.js";
import authJWT from "../middleware/authJWT.js";
import authorize from "../middleware/authorize.js";

const routes = Router();

// Public routes
routes.get("/", goteiController.index);
routes.get("/:id", validateId, goteiController.show);

// Protected routes
routes.post(
  "/",
  authJWT,
  authorize(["admin"]),
  goteiController.create
);

routes.put(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  goteiController.update
);

routes.delete(
  "/:id",
  authJWT,
  authorize(["admin"]),
  validateId,
  goteiController.remove
);

export default routes;
