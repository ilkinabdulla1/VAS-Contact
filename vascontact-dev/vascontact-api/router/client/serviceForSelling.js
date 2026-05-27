const express = require("express");
const router = express.Router();
const serviceForSelling = require("../../controller/serviceForSelling");
const upload = require('../../middleware/multer')

router.route('/')
  .get(serviceForSelling.getAllServiceForSelling)
router.route('/')
  .post(serviceForSelling.responceSelling)

router.route('/:id')
  .get(serviceForSelling.getServiceForSelling)

module.exports = router