const express = require("express");
const router = express.Router();
const order = require("../../controller/order");

router.get("/", order.getAllOrders);
router.get("/:id", order.getOrder);
router.post("/", express.urlencoded({ extended: true }), order.createOrder);


module.exports = router;
