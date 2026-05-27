const express = require("express");
const router = express.Router();
const partner = require("../../controller/partner");
const upload = require('../../middleware/multer')

router.route('/')
  .get(partner.getAllPartner)

router.route('/:id')
  .get(partner.getPartner)


module.exports = router