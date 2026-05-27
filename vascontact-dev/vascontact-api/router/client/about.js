const express = require("express");
const router = express.Router();
const about = require("../../controller/about");

router.route('/')
  .get(about.getAllAbout)

router.route('/:id')
  .get(about.getAbout)

module.exports = router