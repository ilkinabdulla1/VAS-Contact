const express = require("express");
const router = express.Router();
const count = require("../../controller/count");

router.route("/").get(count.getAllCount);

router.route("/:id").get(count.getCount);


module.exports = router