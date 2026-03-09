"use strict";

const {
  ArchiveRecord,
  ArchiveCategory,
  ArchiveVersion,
  ArchiveAccessLog,
} = require("../models");

const recordIncludes = [
  {
    model: ArchiveCategory,
    as: "category",
    attributes: ["id", "name"],
    required: false,
  },
];

// ── Get All Records ──────────────────────────────────────────
exports.getAllRecords = async () => {
  return await ArchiveRecord.findAll({
    include: recordIncludes,
    order: [["created_at", "DESC"]],
  });
};

// ── Get Record By ID ─────────────────────────────────────────
exports.getRecordById = async (id) => {
  const record = await ArchiveRecord.findOne({
    where: { id },
    include: recordIncludes,
  });
  if (!record) throw { status: 404, message: "Archive record not found" };
  return record;
};

// ── Create Record ────────────────────────────────────────────
exports.createRecord = async (data, uploadedBy) => {
  const {
    category_id,
    title,
    description,
    file_url,
    file_type,
    file_size,
    document_date,
    visibility,
  } = data;

  const category = await ArchiveCategory.findByPk(category_id);
  if (!category) throw { status: 404, message: "Archive category not found" };

  const record = await ArchiveRecord.create({
    category_id,
    title,
    description: description || null,
    file_url,
    file_type,
    file_size: file_size || null,
    document_date: document_date || null,
    visibility: visibility || "public",
    status: "pending",
    uploaded_by: uploadedBy,
    approved_by: null,
    is_deleted: 0,
  });

  // Create initial version
  await ArchiveVersion.create({
    record_id: record.id,
    file_url,
    file_type,
    version_number: 1,
    uploaded_by: uploadedBy,
  });

  return await exports.getRecordById(record.id);
};

// ── Update Record ────────────────────────────────────────────
exports.updateRecord = async (id, data, uploadedBy) => {
  const record = await ArchiveRecord.findOne({ where: { id } });
  if (!record) throw { status: 404, message: "Archive record not found" };

  if (record.status === "deleted")
    throw { status: 400, message: "Cannot update a deleted record" };

  const {
    category_id,
    title,
    description,
    file_url,
    file_type,
    file_size,
    document_date,
    visibility,
  } = data;

  if (category_id) {
    const category = await ArchiveCategory.findByPk(category_id);
    if (!category) throw { status: 404, message: "Archive category not found" };
  }

  // If file changed, create a new version
  if (file_url && file_url !== record.file_url) {
    const lastVersion = await ArchiveVersion.findOne({
      where: { record_id: id },
      order: [["version_number", "DESC"]],
    });
    const nextVersion = lastVersion ? lastVersion.version_number + 1 : 1;

    await ArchiveVersion.create({
      record_id: id,
      file_url,
      file_type: file_type || record.file_type,
      version_number: nextVersion,
      uploaded_by: uploadedBy,
    });
  }

  await record.update({
    ...(category_id && { category_id }),
    ...(title && { title }),
    ...(description !== undefined && { description }),
    ...(file_url && { file_url }),
    ...(file_type && { file_type }),
    ...(file_size !== undefined && { file_size }),
    ...(document_date !== undefined && { document_date }),
    ...(visibility && { visibility }),
    status: "pending", // reset to pending on update
    approved_by: null,
  });

  return await exports.getRecordById(id);
};

// ── Approve Record ───────────────────────────────────────────
exports.approveRecord = async (id, approvedBy) => {
  const record = await ArchiveRecord.findOne({ where: { id } });
  if (!record) throw { status: 404, message: "Archive record not found" };

  if (record.status !== "pending")
    throw { status: 400, message: "Only pending records can be approved" };

  await record.update({ status: "approved", approved_by: approvedBy });
  return await exports.getRecordById(id);
};

// ── Soft Delete Record ───────────────────────────────────────
exports.deleteRecord = async (id, deletedBy) => {
  const record = await ArchiveRecord.findOne({ where: { id } });
  if (!record) throw { status: 404, message: "Archive record not found" };

  await record.update({
    is_deleted: 1,
    deleted_at: new Date(),
    deleted_by: deletedBy,
    status: "deleted",
  });

  return { message: "Archive record deleted successfully." };
};

// ── Get Versions for a Record ────────────────────────────────
exports.getVersions = async (recordId) => {
  const record = await ArchiveRecord.findOne({ where: { id: recordId } });
  if (!record) throw { status: 404, message: "Archive record not found" };

  return await ArchiveVersion.findAll({
    where: { record_id: recordId },
    order: [["version_number", "DESC"]],
  });
};

// ── Log Access ───────────────────────────────────────────────
exports.logAccess = async (recordId, accessedBy, action) => {
  const record = await ArchiveRecord.findOne({ where: { id: recordId } });
  if (!record) throw { status: 404, message: "Archive record not found" };

  await ArchiveAccessLog.create({
    record_id: recordId,
    accessed_by: accessedBy,
    action,
    accessed_at: new Date(),
  });

  return record;
};

// ── Get Access Logs for a Record ─────────────────────────────
exports.getAccessLogs = async (recordId) => {
  const record = await ArchiveRecord.findOne({ where: { id: recordId } });
  if (!record) throw { status: 404, message: "Archive record not found" };

  return await ArchiveAccessLog.findAll({
    where: { record_id: recordId },
    order: [["accessed_at", "DESC"]],
  });
};

// ── Get All Categories ───────────────────────────────────────
exports.getAllCategories = async () => {
  return await ArchiveCategory.findAll({ order: [["name", "ASC"]] });
};

// ── Get Category By ID ───────────────────────────────────────
exports.getCategoryById = async (id) => {
  const category = await ArchiveCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Archive category not found" };
  return category;
};

// ── Create Category ──────────────────────────────────────────
exports.createCategory = async (data) => {
  const { name, description } = data;
  const existing = await ArchiveCategory.findOne({ where: { name } });
  if (existing) throw { status: 409, message: "Category name already exists" };
  return await ArchiveCategory.create({
    name,
    description: description || null,
  });
};

// ── Update Category ──────────────────────────────────────────
exports.updateCategory = async (id, data) => {
  const category = await ArchiveCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Archive category not found" };

  const { name, description } = data;
  if (name && name !== category.name) {
    const existing = await ArchiveCategory.findOne({ where: { name } });
    if (existing)
      throw { status: 409, message: "Category name already exists" };
  }

  await category.update({
    ...(name && { name }),
    ...(description !== undefined && { description }),
  });

  return category;
};

// ── Delete Category ──────────────────────────────────────────
exports.deleteCategory = async (id) => {
  const category = await ArchiveCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Archive category not found" };

  const inUse = await ArchiveRecord.count({ where: { category_id: id } });
  if (inUse > 0)
    throw {
      status: 400,
      message: `Cannot delete. ${inUse} record(s) are using this category`,
    };

  await category.destroy();
  return { message: "Archive category deleted successfully." };
};
