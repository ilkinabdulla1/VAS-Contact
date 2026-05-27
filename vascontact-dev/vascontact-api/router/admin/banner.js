const express = require("express");
const router = express.Router();
const banner = require("../../controller/banner");
const upload = require('../../middleware/multer')

router.route('/')
  .get(banner.getAllBanner)
  .post(upload.fields([{name:'image'}]),banner.createBanner);

router.route('/:id')
  .get(banner.getBanner)
  .put(upload.fields([{name:'image'}]),banner.updateBanner)
  .delete(banner.deleteBanner);

module.exports = router