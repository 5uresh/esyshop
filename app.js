const express = require('express');
const app = express();
const PORT = process.env.Port || 3000;

app.get("/", (req, res) =>{
    res.send("welcome to ezyshop");
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})