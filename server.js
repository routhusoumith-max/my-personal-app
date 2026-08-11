
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const authRoutes = require("./routes/auth");
const appRoutes = require("./routes/apps");

const server = express();

server.use(cors());

server.use(express.json());

server.get("/", (req, res) => {
  res.json({
    message:
      "My Personal Apps API is running",
  });
});

app.get('/', (req, res) => {
  res.send('API is running successfully!');
});



server.use(
  "/api/auth",
  authRoutes
);

server.use(
  "/api/apps",
  appRoutes
);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(
      "✅ MongoDB connected"
    );

    server.listen(
      process.env.PORT,
      () => {
        console.log(
          `✅ Server running on http://localhost:${process.env.PORT}`
        );
      }
    );
  })
  .catch((error) => {
    console.error(
      "❌ MongoDB connection failed:",
      error
    );
  });

 mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");

    server.listen(
      process.env.PORT || 5000,
      "0.0.0.0",
      () => {
        console.log(
          "✅ Backend running on port 5000"
        );
      }
    );
  })
  .catch((error) => {
    console.error(
      "❌ MongoDB connection failed:",
      error
    );
  });
  