const express = require("express");
const router = express.Router();
const galery = require("../../controller/galery");
const upload = require('../../middleware/multer')

router.route('/')
  .get(galery.getAllGalery)
  .post(upload.fields([{name:'image'}]),galery.createGalery);

router.route('/:id')
  .get(galery.getGalery)
  .put(upload.fields([{name:'image'}]),galery.updateGalery)
  .delete(galery.deleteGalery);

module.exports = router