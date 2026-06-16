const express = require("express");

const app = express();

app.use(express.json());

app.post("/movie", (req, res) => {
  console.log(req.body);

  res.send("Movie received");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

