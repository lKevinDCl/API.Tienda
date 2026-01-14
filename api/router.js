const express = require("express");
//const { IAMAuth } = require ("aloux-iam");
const router = express.Router();

const store = require("./controllers/store");
const product = require("./controllers/product");
const sale = require("./controllers/sale")

//store
router.post("/store", store.create);
router.get("/store", store.retrive);
router.post ("/store/paginate", store.retrivePaginate);
router.get("/store/:STORE_ID", store.detail); 
router.delete("/store/:STORE_ID", store.delete);
router.patch("/store/:STORE_ID", store.update);

//Products
router.post("/product", product.create);
router.get("/product", product.retrive);
router.post("/product/paginate", product.retrivePaginate);
router.get("/product/:PRODUCT_ID", product.detail); 
router.delete("/product/:PRODUCT_ID", product.delete);
router.patch("/product/:PRODUCT_ID", product.update);

//sale
router.post("/sale", sale.create);
router.get("/sale", sale.retrive);
router.post("/sale/paginate", sale.retrivePaginate);
router.get("/sale/:SALE_ID", sale.detail); 
router.delete("/sale/:SALE_ID", sale.delete);
router.patch("/sale/:SALE_ID", sale.update);

module.exports = router;