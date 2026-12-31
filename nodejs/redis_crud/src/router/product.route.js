const express = require("express");
const productController = require("../controller/product.controller");

const router = express.Router();




router.post('/create/product',productController.createProduct);
router.get('/products', productController.getProducts);
// router.get('/product/:slug', productController.getProductBySlug);
// router.put('/product/:slug',upload.single("image"),Validation.validate(ProductValidation.UpdateProduct),productController.updateProduct);
// router.delete('/product/:id', productController.deleteProduct);




module.exports = router;
