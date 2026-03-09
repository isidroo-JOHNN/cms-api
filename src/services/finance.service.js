"use strict";

const {
  FinancialRecord,
  FinancialCategory,
  Member,
  User,
} = require("../models");

const recordIncludes = [
  {
    model: Member,
    attributes: ["id", "first_name", "last_name"],
    required: false,
  },
  {
    model: FinancialCategory,
    as: "category",
    attributes: ["id", "name", "description"],
    required: false,
  },
];

// ── Get All Financial Records ────────────────────────────────
exports.getAllRecords = async () => {
  return await FinancialRecord.findAll({
    include: recordIncludes,
    order: [["transaction_date", "DESC"]],
  });
};

// ── Get Financial Record By ID ───────────────────────────────
exports.getRecordById = async (id) => {
  const record = await FinancialRecord.findOne({
    where: { id },
    include: recordIncludes,
  });
  if (!record) throw { status: 404, message: "Financial record not found" };
  return record;
};

// ── Create Financial Record ──────────────────────────────────
exports.createRecord = async (data, recordedBy) => {
  const {
    member_id,
    category_id,
    receipt_number,
    amount,
    transaction_date,
    notes,
  } = data;

  const member = await Member.findByPk(member_id);
  if (!member) throw { status: 404, message: "Member not found" };

  const category = await FinancialCategory.findByPk(category_id);
  if (!category) throw { status: 404, message: "Financial category not found" };

  if (!category.is_active)
    throw { status: 400, message: "Financial category is inactive" };

  const record = await FinancialRecord.create({
    member_id,
    category_id,
    receipt_number: receipt_number || null,
    amount,
    transaction_date,
    recorded_by: recordedBy,
    notes: notes || null,
    is_deleted: 0,
  });

  return await exports.getRecordById(record.id);
};

// ── Update Financial Record ──────────────────────────────────
exports.updateRecord = async (id, data) => {
  const record = await FinancialRecord.findOne({ where: { id } });
  if (!record) throw { status: 404, message: "Financial record not found" };

  const {
    member_id,
    category_id,
    receipt_number,
    amount,
    transaction_date,
    notes,
  } = data;

  if (member_id) {
    const member = await Member.findByPk(member_id);
    if (!member) throw { status: 404, message: "Member not found" };
  }

  if (category_id) {
    const category = await FinancialCategory.findByPk(category_id);
    if (!category)
      throw { status: 404, message: "Financial category not found" };
    if (!category.is_active)
      throw { status: 400, message: "Financial category is inactive" };
  }

  await record.update({
    ...(member_id && { member_id }),
    ...(category_id && { category_id }),
    ...(receipt_number !== undefined && { receipt_number }),
    ...(amount !== undefined && { amount }),
    ...(transaction_date && { transaction_date }),
    ...(notes !== undefined && { notes }),
  });

  return await exports.getRecordById(id);
};

// ── Soft Delete Financial Record ─────────────────────────────
exports.deleteRecord = async (id, deletedBy) => {
  const record = await FinancialRecord.findOne({ where: { id } });
  if (!record) throw { status: 404, message: "Financial record not found" };

  await record.update({
    is_deleted: 1,
    deleted_at: new Date(),
    deleted_by: deletedBy,
  });

  return { message: "Financial record deleted successfully." };
};

// ── Get All Categories ───────────────────────────────────────
exports.getAllCategories = async () => {
  return await FinancialCategory.findAll({
    order: [["name", "ASC"]],
  });
};

// ── Get Category By ID ───────────────────────────────────────
exports.getCategoryById = async (id) => {
  const category = await FinancialCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Financial category not found" };
  return category;
};

// ── Create Category ──────────────────────────────────────────
exports.createCategory = async (data) => {
  const { name, description } = data;

  const existing = await FinancialCategory.findOne({ where: { name } });
  if (existing) throw { status: 409, message: "Category name already exists" };

  return await FinancialCategory.create({
    name,
    description: description || null,
    is_active: 1,
  });
};

// ── Update Category ──────────────────────────────────────────
exports.updateCategory = async (id, data) => {
  const category = await FinancialCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Financial category not found" };

  const { name, description, is_active } = data;

  if (name && name !== category.name) {
    const existing = await FinancialCategory.findOne({ where: { name } });
    if (existing)
      throw { status: 409, message: "Category name already exists" };
  }

  await category.update({
    ...(name && { name }),
    ...(description !== undefined && { description }),
    ...(is_active !== undefined && { is_active }),
  });

  return category;
};

// ── Delete Category ──────────────────────────────────────────
exports.deleteCategory = async (id) => {
  const category = await FinancialCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Financial category not found" };

  const inUse = await FinancialRecord.count({ where: { category_id: id } });
  if (inUse > 0)
    throw {
      status: 400,
      message: `Cannot delete category. ${inUse} record(s) are using it`,
    };

  await category.destroy();
  return { message: "Financial category deleted successfully." };
};
