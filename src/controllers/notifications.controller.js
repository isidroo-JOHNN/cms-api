"use strict";

const notificationsService = require("../services/notifications.service");

exports.getUserNotifications = async (req, res, next) => {
  try {
    res.json(await notificationsService.getUserNotifications(req.user.userId));
  } catch (err) {
    next(err);
  }
};

exports.getUnreadNotifications = async (req, res, next) => {
  try {
    res.json(
      await notificationsService.getUnreadNotifications(req.user.userId),
    );
  } catch (err) {
    next(err);
  }
};

exports.getNotificationById = async (req, res, next) => {
  try {
    res.json(
      await notificationsService.getNotificationById(
        req.params.id,
        req.user.userId,
      ),
    );
  } catch (err) {
    next(err);
  }
};

exports.createNotification = async (req, res, next) => {
  try {
    res
      .status(201)
      .json(await notificationsService.createNotification(req.body));
  } catch (err) {
    next(err);
  }
};

exports.markAsRead = async (req, res, next) => {
  try {
    res.json(
      await notificationsService.markAsRead(req.params.id, req.user.userId),
    );
  } catch (err) {
    next(err);
  }
};

exports.markAllAsRead = async (req, res, next) => {
  try {
    res.json(await notificationsService.markAllAsRead(req.user.userId));
  } catch (err) {
    next(err);
  }
};

exports.deleteNotification = async (req, res, next) => {
  try {
    res.json(
      await notificationsService.deleteNotification(
        req.params.id,
        req.user.userId,
      ),
    );
  } catch (err) {
    next(err);
  }
};

exports.deleteAllNotifications = async (req, res, next) => {
  try {
    res.json(
      await notificationsService.deleteAllNotifications(req.user.userId),
    );
  } catch (err) {
    next(err);
  }
};
