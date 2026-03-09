"use strict";

const eventsService = require("../services/events.service");

// ── Events ───────────────────────────────────────────────────
exports.getAllEvents = async (req, res, next) => {
  try {
    const result = await eventsService.getAllEvents();
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getEventById = async (req, res, next) => {
  try {
    const result = await eventsService.getEventById(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.createEvent = async (req, res, next) => {
  try {
    const result = await eventsService.createEvent(req.body, req.user.userId);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

exports.updateEvent = async (req, res, next) => {
  try {
    const result = await eventsService.updateEvent(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.deleteEvent = async (req, res, next) => {
  try {
    const result = await eventsService.deleteEvent(
      req.params.id,
      req.user.userId,
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// ── Event Categories ─────────────────────────────────────────
exports.getAllCategories = async (req, res, next) => {
  try {
    const result = await eventsService.getAllCategories();
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getCategoryById = async (req, res, next) => {
  try {
    const result = await eventsService.getCategoryById(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.createCategory = async (req, res, next) => {
  try {
    const result = await eventsService.createCategory(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

exports.updateCategory = async (req, res, next) => {
  try {
    const result = await eventsService.updateCategory(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    const result = await eventsService.deleteCategory(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// ── Event Registrations ──────────────────────────────────────
exports.getEventRegistrations = async (req, res, next) => {
  try {
    const result = await eventsService.getEventRegistrations(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.registerMember = async (req, res, next) => {
  try {
    const result = await eventsService.registerMember(
      req.params.id,
      req.body.member_id,
    );
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

exports.unregisterMember = async (req, res, next) => {
  try {
    const result = await eventsService.unregisterMember(
      req.params.id,
      req.body.member_id,
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};
