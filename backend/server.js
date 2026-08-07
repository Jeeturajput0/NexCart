const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();
const Port = 3000;
connectDB();

app.use(express.json());
app.use("/auth", require("./routes/authRoute"));
app.use("api/amdin/", require("./routes/protect.routes"));
const PORT = process.env.PORT || 3000;
app.listen(Port, () => {
  console.log(`http://localhost:${Port}/`);
});
