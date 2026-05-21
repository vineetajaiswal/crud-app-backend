require("dotenv").config();

const express = require("express");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");




const app = express();

app.use(express.json());

connectDB();



app.use("/api/users", userRoutes);


// home
app.get("/", (req, res) => {

    res.send("server is running");

});



app.listen(3000, () => {

    console.log("Server started");

});