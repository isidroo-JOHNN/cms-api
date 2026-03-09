"use strict";

const serviceExtrasService = require("../services/service-extras.service");

// ── Attendance Summary ───────────────────────────────────────
exports.getSummaryByService = async (req, res, next) => {
  try {
    res.json(
      await serviceExtrasService.getSummaryByService(req.params.serviceId),
    );
  } catch (err) {
    next(err);
  }
};

exports.upsertSummary = async (req, res, next) => {
  try {
    res.json(
      await serviceExtrasService.upsertSummary(req.params.serviceId, req.body),
    );
  } catch (err) {
    next(err);
  }
};

// ── Service Responses ────────────────────────────────────────
exports.getResponsesByService = async (req, res, next) => {
  try {
    res.json(
      await serviceExtrasService.getResponsesByService(req.params.serviceId),
    );
  } catch (err) {
    next(err);
  }
};

exports.createOrUpdateResponse = async (req, res, next) => {
  try {
    const { member_id, ...data } = req.body;
    res.json(
      await serviceExtrasService.createOrUpdateResponse(
        req.params.serviceId,
        member_id,
        data,
        req.user.userId,
      ),
    );
  } catch (err) {
    next(err);
  }
};

exports.deleteResponse = async (req, res, next) => {
  try {
    res.json(await serviceExtrasService.deleteResponse(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Substitute Requests ──────────────────────────────────────
exports.getAllSubstituteRequests = async (req, res, next) => {
  try {
    res.json(await serviceExtrasService.getAllSubstituteRequests());
  } catch (err) {
    next(err);
  }
};

exports.getSubstituteRequestById = async (req, res, next) => {
  try {
    res.json(
      await serviceExtrasService.getSubstituteRequestById(req.params.id),
    );
  } catch (err) {
    next(err);
  }
};

exports.createSubstituteRequest = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(
        await serviceExtrasService.createSubstituteRequest(
          req.body,
          req.user.userId,
        ),
      );
  } catch (err) {
    next(err);
  }
};

exports.resolveSubstituteRequest = async (req, res, next) => {
  try {
    const { status } = req.body;
    res.json(
      await serviceExtrasService.resolveSubstituteRequest(
        req.params.id,
        status,
        req.user.userId,
      ),
    );
  } catch (err) {
    next(err);
  }
};

exports.deleteSubstituteRequest = async (req, res, next) => {
  try {
    res.json(await serviceExtrasService.deleteSubstituteRequest(req.params.id));
  } catch (err) {
    next(err);
  }
};
