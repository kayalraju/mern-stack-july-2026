require('dotenv').config();
const express=require('express');
const ejs=require('ejs');
const path=require('path');
const DbConnection=require('./src/config/dbcon');
const cors=require('cors');
const helmet=require('helmet');
const morgan=require('morgan');
const logger=require('./src/utils/logger');
const cookieParser=require('cookie-parser');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const SwaggerOptions = require('./swagger.json');
const swaggerDocument = swaggerJsDoc(SwaggerOptions);



const app=express();
//db connection
DbConnection();

app.use(cors([
    {
        origin:'*',
        methods:['GET','POST','PUT','PATCH','DELETE'],
        allowedHeaders:['Content-Type','Authorization'],

    }
]));

app.use(helmet())
app.use(cookieParser())

app.use(morgan('dev'));

app.set('view engine','ejs');
app.set('views','./src/views');
//json
app.use(express.json());
app.use(express.urlencoded({extended:true}));
//create statioc folder
app.use(express.static('public'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads',express.static(path.join(__dirname,'uploads')))


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
const authEjsRouter=require('./src/router/auth.ejsroute')
app.use(authEjsRouter)
const homeRoute=require('./src/router/home.route');
const studentRoute=require('./src/router/student.route');
const productRoute=require('./src/router/product.route');
const authRouter= require('./src/router/auth.route');

app.use(productRoute);
app.use(homeRoute);
app.use('/api',studentRoute);
app.use('/api',authRouter);

//*****admin router */

const adminRouter=require('./src/router/admin/admin.auth.router')
app.use('/api/admin',adminRouter)

const employeeRoute=require('./src/router/employee.route')
app.use('/api',employeeRoute)

const lookupRouter=require('./src/router/lookupRoute')
app.use('/api',lookupRouter)

const Port=process.env.PORT || 3000;

app.listen(Port,()=>{
     logger.info(`server is running on port http://localhost:${Port}`)
})