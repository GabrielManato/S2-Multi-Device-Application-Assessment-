// import express package
const express = require("express");
const app = express();

// port number
const PORT = 3000;

// allow browser to access public folder
app.use(express.static("public"));

// simple API route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from server 👋" });
});

// start server
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
