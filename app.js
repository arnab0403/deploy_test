const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
dotenv.config();


const DB_PASS=process.env.DB_PASS;
const DB_USER=process.env.DB_USER;
const dbURL = `mongodb+srv://${DB_USER}:${DB_PASS}@ecommerce.p0ra0.mongodb.net/?appName=Ecommerce`
mongoose.connect(dbURL)
.then(function(){
    console.log("Database Connected Successfully");
})



const { addUser } = require("./Controller/UserController");



const app = express();
const PORT = process.env.PORT;

app.listen(PORT,function(){
    console.log("Server stared at PORT:", PORT);
})

app.use(express.json());    

app.post("/user",addUser);

app.use("/",function(req,res){
    console.log("Test");
    res.send("Your code has been successfully deployed");
})