const express = require("express");
const router = express.Router();
const about = require("../../controller/about");
const upload = require('../../middleware/multer')

router.route('/')
  .get(about.getAllAbout)
  .post(upload.fields([{name:'image'}]),about.createAbout);

router.route('/:id')
  .get(about.getAbout)
  .put(upload.fields([{name:'image'}]),about.updateAbout)
  .delete(about.deleteAbout);

module.exports = router