const express = require("express");
const router = express.Router();
const path = require("path");

const admin_record = require("/database-model/admin_model.js");

// router.get("/",async(req,res) => {
//     const records = await admin_record.find();
//     res.json(records);
// })

router.post("/", async(req,res) => {
    const {email, password} = req.body;
    if(!email && !password)
    {
        res.status(404).json({message:"Enter your details"});
    }
    const User = await admin_record.findOne({email: email});
    if(User.password == password)
    {
        res.sendFile(path.join(__dirname,'frontend','dashboard.html'));
    }
    else{
        res.status(404).json({message: "Password is wrong"});
    }
})

module.exports = router;
