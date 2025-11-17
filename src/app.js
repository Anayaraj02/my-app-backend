const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const authRoutes = require("./routes/auth");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// ROUTES
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API running...");                      
});

// START SERVER
app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});
