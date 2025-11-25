const express = require("express");

const app = express();

app.get("/hell", (req, res) => {
  res.send("API working");
});

app.listen(3000, () => console.log("server running in 3000"));
