const express = require("express");
const router = express.Router();
const count = require("../../controller/count");

router.route("/").get(count.getAllCount).post(count.createCount);

router
  .route("/:id")
  .get(count.getCount)
  .put(count.updateCount)
  .delete(count.deleteCount);

module.exports = router