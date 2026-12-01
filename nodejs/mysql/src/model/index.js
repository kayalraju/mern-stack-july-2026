const sequelize = require("../config/dbcon");
const Student = require("./student");




// Sync all models
sequelize.sync()
  .then(() => console.log("Database synced"))
  .catch(err => console.error(" Error syncing DB:", err));

module.exports = {Student};
