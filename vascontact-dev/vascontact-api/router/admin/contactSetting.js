const express = require("express");
const router = express.Router();
const contactSetting = require("../../controller/contactSetting");

router.route('/')
  .get(contactSetting.getAllContactSetting)
  .post(contactSetting.createContactSetting);

router.route('/:id')
  .get(contactSetting.getContactSetting)
  .put(contactSetting.updateContactSetting)
  .delete(contactSetting.deleteContactSetting);

module.exports = router