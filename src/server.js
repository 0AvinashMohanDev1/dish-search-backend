import app from "./app.js";
import config from "./config/env.js";
import pool from "./db/connection.js";

const PORT = config.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`Server listening on port ${PORT}`);
// });

async function startServer() {
  try {
    // Try connecting to MySQL
    const connection = await pool.getConnection();
    console.log("✅ MySQL connected successfully!");
    connection.release();

    // Start the server only if DB connected
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error("❌ MySQL Connection Failed:");
    console.error(err.message);
    process.exit(1); // stop server
  }
}

startServer();