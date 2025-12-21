require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`Server started at http://localhost:${PORT}/`);
    });

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();