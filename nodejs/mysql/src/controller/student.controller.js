const Student = require("../model/student");

class StudentController {
  async getallStudent(req, res) {
    try {
      const getstudent = await Student.findAll({
        where: {
          id: 1,
        },
      });
      return res.status(200).json({
        message: "Students found successfully",
        data: getstudent,
      });
    } catch (error) {
      return res.status(500).json({ error: "Failed to find students" });
    }
  }
  async createStudent(req, res) {
    try {
      const { name, mobile, course } = req.body;
      const student = await Student.create({ name, mobile, course });
      return res.status(201).json({
        message: "Student created successfully",
        data: student,
      });
    } catch (error) {
      return res.status(500).json({ error: "Failed to create student" });
    }
  }
}

module.exports = new StudentController();
