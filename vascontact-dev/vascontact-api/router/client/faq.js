const express = require("express");
const router = express.Router();
const faq = require("../../controller/faq");

router.route('/')
  .get(faq.getAllFaq)

router.route('/:id')
  .get(faq.getFaq)

module.exports = router