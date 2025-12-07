const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require('dotenv').config();


const app = express();
const connectDB = require("./config/db");
const userRoutes = require("./routes/users");

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());


// Connect DB
connectDB();

// Routes
app.use("/api/users", userRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
