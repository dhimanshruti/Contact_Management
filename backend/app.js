const express = require("express");
require("dotenv").config();
const morgan = require("morgan");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config(); // ✅ Load env variables

const app = express();

// ✅ Connect DB BEFORE server starts
connectDB();

// ✅ Middlewares
app.use(express.json());
app.use(morgan("tiny"));
app.use(cors());

// ✅ Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/contact", require("./routes/contact"));

// ✅ Test route (optional but useful)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ Server
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});