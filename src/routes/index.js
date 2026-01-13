import Router from "express";

import characterRoutes from "./character.routes.js";
import zanpakutoRoutes from "./zanpakuto.routes.js";
import shikaiRoutes from "./shikai.routes.js";
import bankaiRoutes from "./bankai.routes.js";
import racesRoutes from "./races.routes.js";
import goteiRoutes from "./gotei.routes.js";
import clanRoutes from "./clan.routes.js";
import devRoutes from "./dev.routes.js"

const routes = Router();

routes.use("/dev", devRoutes);

routes.use("/characters", characterRoutes);
routes.use("/zanpakuto", zanpakutoRoutes);
routes.use("/shikai", shikaiRoutes);
routes.use("/bankai", bankaiRoutes);


routes.use("/clans", clanRoutes);
routes.use("/races", racesRoutes);
routes.use("/gotei", goteiRoutes);

export default routes;
