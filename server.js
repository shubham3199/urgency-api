const express = require("express");
const app = express();

let stock = 8;

app.get("/api/stock",(req,res)=>{
  res.json({stock});
});

app.listen(process.env.PORT || 3000);
