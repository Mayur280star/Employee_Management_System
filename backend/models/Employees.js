const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  dob: String,
  designation: String,
  department: String,
  gender: String,
  email: String,
  password: String,
  phone: String,
  image: String, 
});

module.exports = mongoose.model("Employee", employeeSchema);
