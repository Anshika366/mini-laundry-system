const express = require("express");
const router = express.Router();
const controller = require("./controller");

router.post("/orders", controller.createOrder);
router.get("/orders", controller.getOrders);
router.patch("/orders/:id", controller.updateStatus);
router.get("/dashboard", controller.getDashboard);

module.exports = router;
