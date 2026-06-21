require("dotenv").config();

const express = require("express");
const methodOverride = require("method-override");

const connectDB = require("./config/db");

const foodRoutes = require("./routes/foodRoutes");

const app = express();

connectDB();

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));

app.use(methodOverride("_method"));

app.use("/",foodRoutes);

app.listen(process.env.PORT,()=>{
    console.log(`Server Running`);
});