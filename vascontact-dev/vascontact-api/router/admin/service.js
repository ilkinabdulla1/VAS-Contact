const express = require("express");
const router = express.Router();
const service = require("../../controller/service");
const upload = require('../../middleware/multer')

router.route('/')
  .get(service.getAllService)
  .post(upload.fields([{name:'image'}]),service.createService);

router.route('/:id')
  .get(service.getService)
  .put(upload.fields([{name:'image'}]),service.updateService)
  .delete(service.deleteService);

module.exports = router