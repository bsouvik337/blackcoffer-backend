const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();  // load environment variables

const app = express();
app.use(express.json());
app.use(cors());

// IMPORTANT — connect using environment variable
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Connection Error:", err));

app.use("/api/data", require("./routes/dataRoutes"));

const PORT = process.env.PORT || 5000;  // required for Render
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
