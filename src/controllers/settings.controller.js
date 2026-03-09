"use strict";

const settingsService = require("../services/settings.service");

exports.getAllSettings = async (req, res, next) => {
  try {
    res.json(await settingsService.getAllSettings());
  } catch (err) {
    next(err);
  }
};

exports.getSettingByKey = async (req, res, next) => {
  try {
    res.json(await settingsService.getSettingByKey(req.params.key));
  } catch (err) {
    next(err);
  }
};

exports.createSetting = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(await settingsService.createSetting(req.body, req.user.userId));
  } catch (err) {
    next(err);
  }
};

exports.updateSetting = async (req, res, next) => {
  try {
    const { value } = req.body;
    res.json(
      await settingsService.updateSetting(
        req.params.key,
        value,
        req.user.userId,
      ),
    );
  } catch (err) {
    next(err);
  }
};

exports.bulkUpdateSettings = async (req, res, next) => {
  try {
    const { settings } = req.body;
    res.json(
      await settingsService.bulkUpdateSettings(settings, req.user.userId),
    );
  } catch (err) {
    next(err);
  }
};

exports.deleteSetting = async (req, res, next) => {
  try {
    res.json(await settingsService.deleteSetting(req.params.key));
  } catch (err) {
    next(err);
  }
};
