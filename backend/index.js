require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3002;

const connectMongoDB = async ()=> {
    try
    {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected ")
    } catch(error){
        console.log("Error While connceting", error.message);
        process.exit(1);
    }
}

app.listen(PORT, ()=>{
    connectMongoDB();
    console.log("Started to listen");
});