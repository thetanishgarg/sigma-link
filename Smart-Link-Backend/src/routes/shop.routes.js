const express = require('express');
const { getProducts, createProduct, deleteProduct } = require('../controllers/productController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getProducts)
    .post(createProduct);

router.route('/:id')
    .delete(deleteProduct);

module.exports = router;
