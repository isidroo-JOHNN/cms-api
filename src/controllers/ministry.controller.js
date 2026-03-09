"use strict";

const ministryService = require("../services/ministry.service");

// ── Ministry Roles ───────────────────────────────────────────
exports.getAllRoles = async (req, res, next) => {
  try {
    res.json(await ministryService.getAllRoles());
  } catch (err) {
    next(err);
  }
};

exports.getRoleById = async (req, res, next) => {
  try {
    res.json(await ministryService.getRoleById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.createRole = async (req, res, next) => {
  try {
    res.status(201).json(await ministryService.createRole(req.body));
  } catch (err) {
    next(err);
  }
};

exports.updateRole = async (req, res, next) => {
  try {
    res.json(await ministryService.updateRole(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

exports.deleteRole = async (req, res, next) => {
  try {
    res.json(await ministryService.deleteRole(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Ministry Assignments ─────────────────────────────────────
exports.getAllAssignments = async (req, res, next) => {
  try {
    res.json(await ministryService.getAllAssignments());
  } catch (err) {
    next(err);
  }
};

exports.getAssignmentById = async (req, res, next) => {
  try {
    res.json(await ministryService.getAssignmentById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.getAssignmentsByService = async (req, res, next) => {
  try {
    res.json(
      await ministryService.getAssignmentsByService(req.params.serviceId),
    );
  } catch (err) {
    next(err);
  }
};

exports.createAssignment = async (req, res, next) => {
  try {
    res.status(201).json(await ministryService.createAssignment(req.body));
  } catch (err) {
    next(err);
  }
};

exports.updateAssignment = async (req, res, next) => {
  try {
    res.json(await ministryService.updateAssignment(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

exports.deleteAssignment = async (req, res, next) => {
  try {
    res.json(await ministryService.deleteAssignment(req.params.id));
  } catch (err) {
    next(err);
  }
};
