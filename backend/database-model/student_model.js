const mongoose = require("mongoose");

const studentSchema = mongoose.Schema({
    roll: {type: String, required: true , unique: true},
    name: {type: String, required: true},
    marks: {type: String, required: true},
    course: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    phone: {type: String, required: true, unique : true}
});

const studentModel = mongoose.model("student_record", studentSchema);

module.exports = studentModel;