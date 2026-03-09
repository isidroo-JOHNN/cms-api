"use strict";

const auditService = require("../services/audit.service");

exports.getAllLogs = async (req, res, next) => {
  try {
    res.json(await auditService.getAllLogs());
  } catch (err) {
    next(err);
  }
};

exports.getLogById = async (req, res, next) => {
  try {
    res.json(await auditService.getLogById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.getLogsByUser = async (req, res, next) => {
  try {
    res.json(await auditService.getLogsByUser(req.params.userId));
  } catch (err) {
    next(err);
  }
};

exports.getLogsByTable = async (req, res, next) => {
  try {
    res.json(await auditService.getLogsByTable(req.params.table));
  } catch (err) {
    next(err);
  }
};
