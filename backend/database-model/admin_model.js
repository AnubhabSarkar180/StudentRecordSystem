const mongoose = require("mongoose");

const admin_recordSchema = mongoose.Schema({
    email: {type: string, required: true, unique: true},
    password: {type: string, required: true, unique: true},
    name: {type: string}
});

const admin_record = mongoose.model("admin_record",admin_recordSchema);

module.exports(admin_record);