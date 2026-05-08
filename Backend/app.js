const express = require("express");
const cors = require("cors");

const route_auth = require("./routes/route_auth");
const router = require("./routes/router");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", route_auth);
app.use("/api/notes", router);

module.exports = app;