require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/complaints", require("./routes/complaint.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));

app.get("/", (req, res) => {
  res.send("Campus Complaint Management API is running");
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
