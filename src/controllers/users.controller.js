"use strict";

const usersService = require("../services/users.service");

exports.getAllUsers = async (req, res, next) => {
  try {
    const result = await usersService.getAllUsers();
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const result = await usersService.getUserById(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.createUser = async (req, res, next) => {
  try {
    const result = await usersService.createUser(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const result = await usersService.updateUser(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.deactivateUser = async (req, res, next) => {
  try {
    const result = await usersService.deactivateUser(
      req.params.id,
      req.user.userId,
    );
    res.json(result);
  } catch (err) {
    next(err);
  }
};
