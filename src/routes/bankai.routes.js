import { Router } from "express";
import bankaiController from "../controllers/BankaiController.js";
import validateId from "../middleware/validateId.js";
import authJWT from "../middleware/authJWT.js";
import authorize from "../middleware/authorize.js";

const routes = Router();

// Public routes
routes.get("/", bankaiController.index);
routes.get("/:id", validateId, bankaiController.show);

// Protected routes
routes.post("/", authJWT, authorize(["admin"]), bankaiController.create);

routes.put("/:id", authJWT, authorize(["admin"]), validateId, bankaiController.update);

routes.delete("/:id", authJWT, authorize(["admin"]), validateId, bankaiController.remove);

export default routes;
