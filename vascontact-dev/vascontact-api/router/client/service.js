const express = require("express");
const router = express.Router();
const service = require("../../controller/service");

router.route('/')
  .get(service.getAllService)

router.route('/:id')
  .get(service.getService)


module.exports = router