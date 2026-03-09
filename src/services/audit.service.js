"use strict";

const { AuditLog } = require("../models");

// ── Get All Audit Logs ───────────────────────────────────────
exports.getAllLogs = async () => {
  return await AuditLog.findAll({ order: [["created_at", "DESC"]] });
};

// ── Get Audit Log By ID ──────────────────────────────────────
exports.getLogById = async (id) => {
  const log = await AuditLog.findByPk(id);
  if (!log) throw { status: 404, message: "Audit log not found" };
  return log;
};

// ── Get Logs By User ─────────────────────────────────────────
exports.getLogsByUser = async (userId) => {
  return await AuditLog.findAll({
    where: { user_id: userId },
    order: [["created_at", "DESC"]],
  });
};

// ── Get Logs By Table ────────────────────────────────────────
exports.getLogsByTable = async (targetTable) => {
  return await AuditLog.findAll({
    where: { target_table: targetTable },
    order: [["created_at", "DESC"]],
  });
};

// ── Create Audit Log ─────────────────────────────────────────
exports.createLog = async (data) => {
  const {
    user_id,
    action,
    target_table,
    target_id,
    old_values,
    new_values,
    ip_address,
  } = data;
  return await AuditLog.create({
    user_id,
    action,
    target_table: target_table || null,
    target_id: target_id || null,
    old_values: old_values || null,
    new_values: new_values || null,
    ip_address: ip_address || null,
  });
};
