const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const articleRoutes = require("./routes/articleRoutes");
const destinationRoutes = require("./routes/destinationRoutes");

const app = express();

// ✅ Middleware
app.use(express.json());
app.use(
  cors({
    origin: "*", // allow all (safe for this project)
  })
);

// ✅ Routes
app.use("/articles", articleRoutes);
app.use("/destinations", destinationRoutes);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected ✅"))
  .catch((err) => console.log("DB Error:", err));

// ✅ Dynamic Port (IMPORTANT for deployment)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});