// const express = require("express");
// require("dotenv").config();
// const morgan = require("morgan");
// const cors = require("cors");
// const dotenv = require("dotenv");

// const connectDB = require("./config/db");

// dotenv.config(); 

// const app = express();


// connectDB();


// app.use(express.json());
// app.use(morgan("tiny"));
// app.use(cors());


// app.use("/api/auth", require("./routes/auth"));
// app.use("/api/contact", require("./routes/contact"));


// app.get("/", (req, res) => {
//   res.send("API is running...");
// });


// const PORT = process.env.PORT || 8000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config(); // only once ✅

const app = express();

// DB connection
connectDB();

// Middlewares
app.use(express.json());
app.use(morgan("tiny"));
app.use(cors());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/contact", require("./routes/contact"));

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});