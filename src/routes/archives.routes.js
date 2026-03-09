"use strict";

const router = require("express").Router();
const ctrl = require("../controllers/archives.controller");
const auth = require("../middlewares/verifyToken");
const authorize = require("../middlewares/authorize");

// ── Records ──────────────────────────────────────────────────
router.get("/", auth, authorize("archives", "read"), ctrl.getAllRecords);
router.get("/:id", auth, authorize("archives", "read"), ctrl.getRecordById);
router.post("/", auth, authorize("archives", "create"), ctrl.createRecord);
router.put("/:id", auth, authorize("archives", "update"), ctrl.updateRecord);
router.patch(
  "/:id/approve",
  auth,
  authorize("archives", "update"),
  ctrl.approveRecord,
);
router.delete("/:id", auth, authorize("archives", "delete"), ctrl.deleteRecord);

// ── Versions ─────────────────────────────────────────────────
router.get(
  "/:id/versions",
  auth,
  authorize("archives", "read"),
  ctrl.getVersions,
);

// ── Access Logs ──────────────────────────────────────────────
router.post("/:id/view", auth, authorize("archives", "read"), ctrl.logView);
router.post(
  "/:id/download",
  auth,
  authorize("archives", "read"),
  ctrl.logDownload,
);
router.get(
  "/:id/logs",
  auth,
  authorize("archives", "read"),
  ctrl.getAccessLogs,
);

// ── Categories ───────────────────────────────────────────────
router.get(
  "/categories",
  auth,
  authorize("archives", "read"),
  ctrl.getAllCategories,
);
router.get(
  "/categories/:id",
  auth,
  authorize("archives", "read"),
  ctrl.getCategoryById,
);
router.post(
  "/categories",
  auth,
  authorize("archives", "create"),
  ctrl.createCategory,
);
router.put(
  "/categories/:id",
  auth,
  authorize("archives", "update"),
  ctrl.updateCategory,
);
router.delete(
  "/categories/:id",
  auth,
  authorize("archives", "delete"),
  ctrl.deleteCategory,
);

module.exports = router;
