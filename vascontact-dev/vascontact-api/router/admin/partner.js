const express = require("express");
const router = express.Router();
const partner = require("../../controller/partner");
const upload = require('../../middleware/multer')

router.route('/')
  .get(partner.getAllPartner)
  .post(upload.fields([{name:'image'}]),partner.createPartner);

router.route('/:id')
  .get(partner.getPartner)
  .put(upload.fields([{name:'image'}]),partner.updatePartner)
  .delete(partner.deletePartner);

module.exports = router