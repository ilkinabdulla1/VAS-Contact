const express = require("express");
const router = express.Router();
const galery = require("../../controller/galery");

router.route('/')
  .get(galery.getAllGalery)

router.route('/:id')
  .get(galery.getGalery)


module.exports = router