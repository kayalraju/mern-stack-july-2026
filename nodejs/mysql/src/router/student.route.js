const express = require('express');
const studentController = require('../controller/student.controller');
const router = express.Router();

router.get('/students', studentController.getallStudent);
router.post('/students', studentController.createStudent);

module.exports = router;