const express=require('express');
const StudentController = require('../controller/Student.Controller');
const upload = require('../utils/multer');
const Auth = require('../middleware/auth');
const Validation = require('../validation');
const StudentValidation = require('../validation/student.validation');

const Route=express.Router();



//Route.post('/student/create', Validation.validate(StudentValidation.createStudent),Auth,upload.single('image'),StudentController.CreateStudent)

/**
* @swagger
* /api/student/create:
*   post:
*     summary: create Student
*     tags:
*       - Student
*     produces:
*       - application/json
*     parameters:
 *      - in: body
 *        name: Add student
 *        description: Add student in MongoDB.
 *        schema:
 *          type: object
 *          required:
 *            - name
 *            - email
 *            - phone
 *            - address
 *          properties:
 *            name:
 *              type: string
 *            email:
 *              type: string
 *            phone:
 *              type: number
 *            address:
 *              type: string
 *     responses:
 *        201:
 *          description: student data added
 *        400:
 *          description: Bad Request
*        500:
*          description: Server Error
*/
Route.post('/student/create',StudentController.CreateStudent)
/**
 * @swagger
 * /api/student:
 *  get:
 *    summary: Get all the student from Database
 *    tags:
 *       - Student
 *    produces:
 *      - application/json
 *    responses:
 *      '200':
 *        description: data fetched successfully.
 */
Route.get('/student',StudentController.getStudent)
Route.get('/student/:id',Auth,StudentController.getsingledata)
Route.put('/student/update/:id',Auth,StudentController.updateStudent)
Route.delete('/student/delete/:id',Auth,StudentController.deleteStudent)


//search student
Route.get("/search", StudentController.searchStudent);

Route.get("/filter", StudentController.filterStudent);
module.exports=Route


