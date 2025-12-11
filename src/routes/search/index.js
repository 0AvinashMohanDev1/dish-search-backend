import { Router } from "express";
import { SearchRoutes } from "./routes.js";
import { Middleware } from "../../middleware/auth.js";

export class SearchRouter {
  router;

  constructor() {
    this.router = Router();
    // attach auth middleware (pass-through for now)
    const mw = new Middleware();
    this.router.use(mw.authMiddleware);

    // route: GET /search/dishes
    this.router.get("/dishes", SearchRoutes.get);
  }
}
