const express = require("express");
const router = express.Router();
const banner = require("../../controller/banner");
const upload = require('../../middleware/multer')

router.route('/')
  .get(banner.getAllBanner)

router.route('/:id')
  .get(banner.getBanner)


module.exports = router