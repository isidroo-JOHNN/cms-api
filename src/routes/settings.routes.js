"use strict";

const router = require("express").Router();
const ctrl = require("../controllers/settings.controller");
const auth = require("../middlewares/verifyToken");
const authorize = require("../middlewares/authorize");

router.get("/", auth, authorize("settings", "read"), ctrl.getAllSettings);
router.get("/:key", auth, authorize("settings", "read"), ctrl.getSettingByKey);
router.post("/", auth, authorize("settings", "create"), ctrl.createSetting);
router.put(
  "/bulk",
  auth,
  authorize("settings", "update"),
  ctrl.bulkUpdateSettings,
);
router.put("/:key", auth, authorize("settings", "update"), ctrl.updateSetting);
router.delete(
  "/:key",
  auth,
  authorize("settings", "delete"),
  ctrl.deleteSetting,
);

module.exports = router;
