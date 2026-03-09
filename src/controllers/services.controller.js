"use strict";

const servicesService = require("../services/services.service");

exports.getAllServices = async (req, res, next) => {
  try {
    const result = await servicesService.getAllServices();
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getServiceById = async (req, res, next) => {
  try {
    const result = await servicesService.getServiceById(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.createService = async (req, res, next) => {
  try {
    const result = await servicesService.createService(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

exports.updateService = async (req, res, next) => {
  try {
    const result = await servicesService.updateService(req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.deleteService = async (req, res, next) => {
  try {
    const result = await servicesService.deleteService(req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
};
