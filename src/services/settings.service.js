"use strict";

const { SystemSetting } = require("../models");

// ── Get All Settings ─────────────────────────────────────────
exports.getAllSettings = async () => {
  return await SystemSetting.findAll({ order: [["key", "ASC"]] });
};

// ── Get Setting By Key ───────────────────────────────────────
exports.getSettingByKey = async (key) => {
  const setting = await SystemSetting.findOne({ where: { key } });
  if (!setting) throw { status: 404, message: "Setting not found" };
  return setting;
};

// ── Update Setting By Key ────────────────────────────────────
exports.updateSetting = async (key, value, updatedBy) => {
  const setting = await SystemSetting.findOne({ where: { key } });
  if (!setting) throw { status: 404, message: "Setting not found" };

  await setting.update({ value, updated_by: updatedBy });
  return setting;
};

// ── Bulk Update Settings ─────────────────────────────────────
exports.bulkUpdateSettings = async (settings, updatedBy) => {
  // settings = [{ key, value }, ...]
  const results = [];

  for (const { key, value } of settings) {
    const setting = await SystemSetting.findOne({ where: { key } });
    if (!setting) throw { status: 404, message: `Setting '${key}' not found` };
    await setting.update({ value, updated_by: updatedBy });
    results.push(setting);
  }

  return results;
};

// ── Create Setting ───────────────────────────────────────────
exports.createSetting = async (data, updatedBy) => {
  const { key, value } = data;

  const existing = await SystemSetting.findOne({ where: { key } });
  if (existing) throw { status: 409, message: "Setting key already exists" };

  return await SystemSetting.create({
    key,
    value: value || null,
    updated_by: updatedBy,
  });
};

// ── Delete Setting ───────────────────────────────────────────
exports.deleteSetting = async (key) => {
  const setting = await SystemSetting.findOne({ where: { key } });
  if (!setting) throw { status: 404, message: "Setting not found" };

  await setting.destroy();
  return { message: "Setting deleted successfully." };
};
