const express = require("express");
const router = express.Router();
const order = require("../../controller/order");

router
    .route('/')
    .get(order.getAllOrders)
    .post(order.createOrder);

router
    .route('/:id')
    .get(order.getOrder)
    .put(order.updateOrder)
    .delete(order.deleteOrder);

module.exports = router;