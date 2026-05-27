const express = require("express");
const router = express.Router();
const serviceForSelling = require("../../controller/serviceForSelling");
const upload = require('../../middleware/multer')

router.route('/')
  .get(serviceForSelling.getAllServiceForSelling)
  .post(upload.fields([{name:'image'}]),serviceForSelling.createServiceForSelling);

router.route('/:id')
  .get(serviceForSelling.getServiceForSelling)
  .put(upload.fields([{name:'image'}]),serviceForSelling.updateServiceForSelling)
  .delete(serviceForSelling.deleteServiceForSelling);

module.exports = router