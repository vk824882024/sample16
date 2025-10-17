import React from 'react'

const server = () => {
    const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// Serve static React files
app.use(express.static(path.join(__dirname, "build")));

// Catch-all handler
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

  return (
    <div>

    
    </div>
  )
}

export default server