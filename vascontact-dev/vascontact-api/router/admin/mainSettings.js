const express = require("express");
const router = express.Router();
const mainSettings = require("../../controller/mainSetting");
const upload = require("../../middleware/multer");

router
  .route("/")
  .get(mainSettings.getAllMainSettings)
  .post(
    upload.fields([{ name: "logoPhoto" }]),
    mainSettings.createMainSettings
  );

router
  .route("/:id")
  .get(mainSettings.getMainSettings)
  .put(upload.fields([{ name: "logoPhoto" }]), mainSettings.updateMainSetting)
  .delete(mainSettings.deleteMainSettings);

module.exports = router;
