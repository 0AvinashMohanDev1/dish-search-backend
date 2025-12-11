import express from "express";
import { SearchRouter } from "./routes/search/index.js";

const app = express();

// JSON parsing
app.use(express.json());

// mount search router under /search
const searchRouter = new SearchRouter();
app.use("/search", searchRouter.router);

// health check
app.get("/health", (req, res) =>
  res.json({ status: true, message: "ok", data: null })
);


// global 404 handler
app.use((req, res) => {
  res.status(404).json({ status: false, message: "Not Found", data: null });
});

export default app;
