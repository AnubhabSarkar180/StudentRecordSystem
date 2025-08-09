import dotenv from "dotenv";
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));;


const Router = require("/routes/Routes.js");

mongoose.connect(MONGO_URL).then(() => {
    console.log("Database is connected");
}
).catch((error) => {
    console.log(error);
})

 app.listen(PORT , () => {
        console.log(`App is running on ${PORT}`);
    });
