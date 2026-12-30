const express = require("express")
const mongo = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()
app.use(express.json())
app.use(cors()) // one domain connect to another domain like 5173 connect to 4500

// connect db -----
const mongo_url=process.env.MONGO_URL
mongo.connect(mongo_url).then(() => {
    console.log("Database is connected");
}).catch((err) => {
    console.log("Database is not connected");
})



const User=require("./model/db")
//Craete ---
app.post("/create", async (req, res) => {
    try {
        const result = await User.create(req.body);

        res.json({
            message: "Data is created",
            data: result
        });

    } catch (err) {
        res.json({
            message: "Data is not created",
            error: err
        });
    }
});

//read ---
app.get("/", async (req, res) => {
    try {
        const result = await User.find({});

        res.json({
            message: "Data fetched",
            data: result
        });

    } catch (err) {
        res.json({
            message: "Data not fetched",
            error: err
        });
    }
});
const port=process.env.PORT || 5000
app.listen(port, () => {
    console.log("Server is running on 4500 port");
});