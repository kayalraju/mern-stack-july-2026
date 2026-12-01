require("dotenv").config();
const express = require("express");
const sequelize = require("./src/config/dbcon");
require("./src/model/index"); // sync tables
const path = require("path");

const app = express();
app.use(express.json());
//app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

// Routes
const studentRoute=require('./src/router/student.route')
app.use(studentRoute)



const PORT = process.env.PORT;
sequelize.authenticate()
  .then(() => {
    console.log("Database connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error(" DB connection error:", err));
