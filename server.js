const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { mongoURI } = require("./config");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(mongoURI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.use("/api/data", require("./routes/dataRoutes"));

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
