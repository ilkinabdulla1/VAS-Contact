const express = require("express");
const router = express.Router();
const faq = require("../../controller/faq");

router.route('/')
  .get(faq.getAllFaq)
  .post(faq.createFaq);

router.route('/:id')
  .get(faq.getFaq)
  .put(faq.updateFaq)
  .delete(faq.deleteFaq);

module.exports = router