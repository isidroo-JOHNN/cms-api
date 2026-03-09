"use strict";

const cellGroupsService = require("../services/cellgroups.service");

exports.getAllCellGroups = async (req, res, next) => {
  try {
    res.json(await cellGroupsService.getAllCellGroups());
  } catch (err) {
    next(err);
  }
};

exports.getCellGroupById = async (req, res, next) => {
  try {
    res.json(await cellGroupsService.getCellGroupById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.createCellGroup = async (req, res, next) => {
  try {
    res.status(201).json(await cellGroupsService.createCellGroup(req.body));
  } catch (err) {
    next(err);
  }
};

exports.updateCellGroup = async (req, res, next) => {
  try {
    res.json(await cellGroupsService.updateCellGroup(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

exports.deleteCellGroup = async (req, res, next) => {
  try {
    res.json(await cellGroupsService.deleteCellGroup(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.getCellGroupHistory = async (req, res, next) => {
  try {
    res.json(await cellGroupsService.getCellGroupHistory(req.params.memberId));
  } catch (err) {
    next(err);
  }
};

exports.createCellGroupHistory = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(
        await cellGroupsService.createCellGroupHistory(
          req.body,
          req.user.userId,
        ),
      );
  } catch (err) {
    next(err);
  }
};
