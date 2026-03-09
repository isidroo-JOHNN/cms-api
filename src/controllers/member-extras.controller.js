"use strict";

const memberExtrasService = require("../services/member-extras.service");

// ── Emergency Contacts ───────────────────────────────────────
exports.getEmergencyContacts = async (req, res, next) => {
  try {
    res.json(
      await memberExtrasService.getEmergencyContacts(req.params.memberId),
    );
  } catch (err) {
    next(err);
  }
};

exports.createEmergencyContact = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(
        await memberExtrasService.createEmergencyContact(
          req.params.memberId,
          req.body,
        ),
      );
  } catch (err) {
    next(err);
  }
};

exports.updateEmergencyContact = async (req, res, next) => {
  try {
    res.json(
      await memberExtrasService.updateEmergencyContact(req.params.id, req.body),
    );
  } catch (err) {
    next(err);
  }
};

exports.deleteEmergencyContact = async (req, res, next) => {
  try {
    res.json(await memberExtrasService.deleteEmergencyContact(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Member Notes ─────────────────────────────────────────────
exports.getMemberNotes = async (req, res, next) => {
  try {
    res.json(await memberExtrasService.getMemberNotes(req.params.memberId));
  } catch (err) {
    next(err);
  }
};

exports.createMemberNote = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(
        await memberExtrasService.createMemberNote(
          req.params.memberId,
          req.body,
          req.user.userId,
        ),
      );
  } catch (err) {
    next(err);
  }
};

exports.deleteMemberNote = async (req, res, next) => {
  try {
    res.json(await memberExtrasService.deleteMemberNote(req.params.id));
  } catch (err) {
    next(err);
  }
};

// ── Member Status History ────────────────────────────────────
exports.getMemberStatusHistory = async (req, res, next) => {
  try {
    res.json(
      await memberExtrasService.getMemberStatusHistory(req.params.memberId),
    );
  } catch (err) {
    next(err);
  }
};

exports.createMemberStatusHistory = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(
        await memberExtrasService.createMemberStatusHistory(
          req.params.memberId,
          req.body,
          req.user.userId,
        ),
      );
  } catch (err) {
    next(err);
  }
};

// ── Invited Members ──────────────────────────────────────────
exports.getAllInvites = async (req, res, next) => {
  try {
    res.json(await memberExtrasService.getAllInvites());
  } catch (err) {
    next(err);
  }
};

exports.getInviteById = async (req, res, next) => {
  try {
    res.json(await memberExtrasService.getInviteById(req.params.id));
  } catch (err) {
    next(err);
  }
};

exports.createInvite = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(await memberExtrasService.createInvite(req.body, req.user.userId));
  } catch (err) {
    next(err);
  }
};

exports.deleteInvite = async (req, res, next) => {
  try {
    res.json(await memberExtrasService.deleteInvite(req.params.id));
  } catch (err) {
    next(err);
  }
};
