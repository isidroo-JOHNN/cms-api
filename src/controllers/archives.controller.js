"use strict";

const archivesService = require("../services/archives.service");

// ── Records ──────────────────────────────────────────────────
exports.getAllRecords = async (req, res, next) => {
  try {
    res.json(await archivesService.getAllRecords());
  } catch (err) {
    next(err);
  }
};

exports.getRecordById = async (req, res, next) => {
  try {
    res.json(await archivesService.getRecordById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.createRecord = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(await archivesService.createRecord(req.body, req.user.userId));
  } catch (err) {
    next(err);
  }
};

exports.updateRecord = async (req, res, next) => {
  try {
    res.json(
      await archivesService.updateRecord(
        req.params.id,
        req.body,
        req.user.userId,
      ),
    );
  } catch (err) {
    next(err);
  }
};

exports.approveRecord = async (req, res, next) => {
  try {
    res.json(
      await archivesService.approveRecord(req.params.id, req.user.userId),
    );
  } catch (err) {
    next(err);
  }
};

exports.deleteRecord = async (req, res, next) => {
  try {
    res.json(
      await archivesService.deleteRecord(req.params.id, req.user.userId),
    );
  } catch (err) {
    next(err);
  }
};

// ── Versions ─────────────────────────────────────────────────
exports.getVersions = async (req, res, next) => {
  try {
    res.json(await archivesService.getVersions(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Access Logs ──────────────────────────────────────────────
exports.logView = async (req, res, next) => {
  try {
    res.json(
      await archivesService.logAccess(req.params.id, req.user.userId, "view"),
    );
  } catch (err) {
    next(err);
  }
};

exports.logDownload = async (req, res, next) => {
  try {
    res.json(
      await archivesService.logAccess(
        req.params.id,
        req.user.userId,
        "download",
      ),
    );
  } catch (err) {
    next(err);
  }
};

exports.getAccessLogs = async (req, res, next) => {
  try {
    res.json(await archivesService.getAccessLogs(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Categories ───────────────────────────────────────────────
exports.getAllCategories = async (req, res, next) => {
  try {
    res.json(await archivesService.getAllCategories());
  } catch (err) {
    next(err);
  }
};

exports.getCategoryById = async (req, res, next) => {
  try {
    res.json(await archivesService.getCategoryById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.createCategory = async (req, res, next) => {
  try {
    res.status(201).json(await archivesService.createCategory(req.body));
  } catch (err) {
    next(err);
  }
};

exports.updateCategory = async (req, res, next) => {
  try {
    res.json(await archivesService.updateCategory(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    res.json(await archivesService.deleteCategory(req.params.id));
  } catch (err) {
    next(err);
  }
};
