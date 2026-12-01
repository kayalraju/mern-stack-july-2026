
const { Sequelize } = require('sequelize');


const sequelize = new Sequelize('mernstackmysql', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});


module.exports = sequelize;





