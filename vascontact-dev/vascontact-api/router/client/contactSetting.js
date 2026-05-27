const express = require("express");
const router = express.Router();
const contactSetting = require("../../controller/contactSetting");

router.route('/')
  .get(contactSetting.getAllContactSetting)

router.route('/:id')
  .get(contactSetting.getContactSetting)

module.exports = router