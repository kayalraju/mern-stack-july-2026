const express=require("express");
const productController = require("../controller/product.controller");

const Router=express.Router();




Router.post('/product',productController.createProduct);
Router.get('/products',productController.getAllProducts);
Router.get('/product/:id',productController.getProductById);
Router.put('/product/:id',productController.updateProduct);
Router.delete('/product/:id',productController.deleteProduct);
module.exports=Router;