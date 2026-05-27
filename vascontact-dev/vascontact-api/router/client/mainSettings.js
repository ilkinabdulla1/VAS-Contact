const express = require("express");
const router = express.Router();
const mainSettings = require("../../controller/mainSetting");

router.route("/").get(mainSettings.getAllMainSettings);

router.route("/:id").get(mainSettings.getMainSettings);

module.exports = router;
