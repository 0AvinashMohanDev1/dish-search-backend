import express from "express";
import { SearchRouter } from "./routes/search/index.js";

const app = express();

// JSON parsing
app.use(express.json());

// Home route
app.get("/", async (req, res) => {
  const dbStatus = global.dbConnected ? "🟢 Connected" : "🔴 Not Connected";

  res.send(`
    <div style="font-family: Arial; padding: 20px; line-height: 1.6;">
      <h2>Dish Search API – Status Page</h2>

      <h3>Server Status: <span style="color: green;">🟢 Running</span></h3>
      <h3>Database Status: ${dbStatus}</h3>

      <p><b>Note:</b> This project uses a free MySQL hosting service which goes into
      sleep mode sometimes.  
      If the API shows an error, please <b>refresh the page after 10–15 seconds</b>.</p>

      <hr />

      <h3>Useful Links</h3>
      <p>📄 Resume: 
        <a href="https://drive.google.com/file/d/1n9YkeOTILwB9G_-FTfWyT5PdJixjDJsL/view?usp=sharing" 
        target="_blank">Click here</a>
      </p>

      <p>🔍 Test API Example: 
        <a href="https://dish-search-backend.onrender.com/search/dishes?name=biryani&minPrice=150&maxPrice=300" 
        target="_blank">Search Dishes</a>
      </p>

      <p style="font-size: 14px; color: gray;">
        Tip: If the API fails initially, the free database is waking up — try again shortly.
      </p>
    </div>
  `);
});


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
