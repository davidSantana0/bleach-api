import { Router } from "express";
import devTokenController from "../controllers/devTokenController.js";

const routes = Router();

routes.post("/token", devTokenController);

export default routes;
