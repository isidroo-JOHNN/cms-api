"use strict";

const inventoryService = require("../services/inventory.service");

// ── Items ────────────────────────────────────────────────────
exports.getAllItems = async (req, res, next) => {
  try {
    res.json(await inventoryService.getAllItems());
  } catch (err) {
    next(err);
  }
};

exports.getItemById = async (req, res, next) => {
  try {
    res.json(await inventoryService.getItemById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.createItem = async (req, res, next) => {
  try {
    res.status(201).json(await inventoryService.createItem(req.body));
  } catch (err) {
    next(err);
  }
};

exports.updateItem = async (req, res, next) => {
  try {
    res.json(await inventoryService.updateItem(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

exports.deleteItem = async (req, res, next) => {
  try {
    res.json(await inventoryService.deleteItem(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Categories ───────────────────────────────────────────────
exports.getAllCategories = async (req, res, next) => {
  try {
    res.json(await inventoryService.getAllCategories());
  } catch (err) {
    next(err);
  }
};

exports.getCategoryById = async (req, res, next) => {
  try {
    res.json(await inventoryService.getCategoryById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.createCategory = async (req, res, next) => {
  try {
    res.status(201).json(await inventoryService.createCategory(req.body));
  } catch (err) {
    next(err);
  }
};

exports.updateCategory = async (req, res, next) => {
  try {
    res.json(await inventoryService.updateCategory(req.params.id, req.body));
  } catch (err) {
    next(err);
  }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    res.json(await inventoryService.deleteCategory(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Requests ─────────────────────────────────────────────────
exports.getAllRequests = async (req, res, next) => {
  try {
    res.json(await inventoryService.getAllRequests());
  } catch (err) {
    next(err);
  }
};

exports.getRequestById = async (req, res, next) => {
  try {
    res.json(await inventoryService.getRequestById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.createRequest = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(await inventoryService.createRequest(req.body, req.user.userId));
  } catch (err) {
    next(err);
  }
};

exports.reviewRequest = async (req, res, next) => {
  try {
    const { status } = req.body;
    res.json(
      await inventoryService.reviewRequest(
        req.params.id,
        status,
        req.user.userId,
      ),
    );
  } catch (err) {
    next(err);
  }
};

exports.deleteRequest = async (req, res, next) => {
  try {
    res.json(await inventoryService.deleteRequest(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Usage ────────────────────────────────────────────────────
exports.getAllUsage = async (req, res, next) => {
  try {
    res.json(await inventoryService.getAllUsage());
  } catch (err) {
    next(err);
  }
};

exports.createUsage = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(await inventoryService.createUsage(req.body, req.user.userId));
  } catch (err) {
    next(err);
  }
};

exports.deleteUsage = async (req, res, next) => {
  try {
    res.json(await inventoryService.deleteUsage(req.params.id));
  } catch (err) {
    next(err);
  }
};
