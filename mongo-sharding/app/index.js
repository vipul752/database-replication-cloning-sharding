const express = require("express");

require("./db");
const User = require("./user.model");

const app = express();

app.get("/seed", async (req, res) => {
  for (let i = 30001; i <= 150000; i++) {
    db.users.insertOne({
      userId: i,
      name: "User " + i,
      payload: "x".repeat(500),
    });
  }

  res.send("Inserted 120000 users");
});

app.listen(3000, () => console.log("Server running on 3000"));
