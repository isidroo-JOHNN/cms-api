"use strict";

const {
  Event,
  EventCategory,
  EventRegistration,
  Member,
} = require("../models");

const eventIncludes = [
  {
    model: EventCategory,
    as: "category",
    attributes: ["id", "name", "description"],
    required: false,
  },
];

// ── Get All Events ───────────────────────────────────────────
exports.getAllEvents = async () => {
  return await Event.findAll({
    include: eventIncludes,
    order: [["start_date", "DESC"]],
  });
};

// ── Get Event By ID ──────────────────────────────────────────
exports.getEventById = async (id) => {
  const event = await Event.findOne({
    where: { id },
    include: eventIncludes,
  });
  if (!event) throw { status: 404, message: "Event not found" };
  return event;
};

// ── Create Event ─────────────────────────────────────────────
exports.createEvent = async (data, createdBy) => {
  const {
    category_id,
    title,
    description,
    start_date,
    end_date,
    location,
    capacity,
    registration_deadline,
    status,
  } = data;

  if (category_id) {
    const category = await EventCategory.findByPk(category_id);
    if (!category) throw { status: 404, message: "Event category not found" };
  }

  const event = await Event.create({
    category_id: category_id || null,
    title,
    description: description || null,
    start_date,
    end_date: end_date || null,
    location: location || null,
    capacity: capacity || null,
    registration_deadline: registration_deadline || null,
    status: status || "draft",
    is_deleted: 0,
    created_by: createdBy,
  });

  return await exports.getEventById(event.id);
};

// ── Update Event ─────────────────────────────────────────────
exports.updateEvent = async (id, data) => {
  const event = await Event.findOne({ where: { id } });
  if (!event) throw { status: 404, message: "Event not found" };

  if (event.status === "completed" || event.status === "cancelled")
    throw {
      status: 400,
      message: "Cannot update a completed or cancelled event",
    };

  const {
    category_id,
    title,
    description,
    start_date,
    end_date,
    location,
    capacity,
    registration_deadline,
    status,
  } = data;

  if (category_id) {
    const category = await EventCategory.findByPk(category_id);
    if (!category) throw { status: 404, message: "Event category not found" };
  }

  await event.update({
    ...(category_id !== undefined && { category_id }),
    ...(title && { title }),
    ...(description !== undefined && { description }),
    ...(start_date && { start_date }),
    ...(end_date !== undefined && { end_date }),
    ...(location !== undefined && { location }),
    ...(capacity !== undefined && { capacity }),
    ...(registration_deadline !== undefined && { registration_deadline }),
    ...(status && { status }),
  });

  return await exports.getEventById(id);
};

// ── Soft Delete Event ────────────────────────────────────────
exports.deleteEvent = async (id, deletedBy) => {
  const event = await Event.findOne({ where: { id } });
  if (!event) throw { status: 404, message: "Event not found" };

  if (event.status === "completed")
    throw { status: 400, message: "Cannot delete a completed event" };

  await event.update({
    is_deleted: 1,
    deleted_at: new Date(),
    deleted_by: deletedBy,
  });

  return { message: "Event deleted successfully." };
};

// ── Get All Event Categories ─────────────────────────────────
exports.getAllCategories = async () => {
  return await EventCategory.findAll({
    order: [["name", "ASC"]],
  });
};

// ── Get Event Category By ID ─────────────────────────────────
exports.getCategoryById = async (id) => {
  const category = await EventCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Event category not found" };
  return category;
};

// ── Create Event Category ────────────────────────────────────
exports.createCategory = async (data) => {
  const { name, description } = data;

  const existing = await EventCategory.findOne({ where: { name } });
  if (existing) throw { status: 409, message: "Category name already exists" };

  return await EventCategory.create({
    name,
    description: description || null,
  });
};

// ── Update Event Category ────────────────────────────────────
exports.updateCategory = async (id, data) => {
  const category = await EventCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Event category not found" };

  const { name, description } = data;

  if (name && name !== category.name) {
    const existing = await EventCategory.findOne({ where: { name } });
    if (existing)
      throw { status: 409, message: "Category name already exists" };
  }

  await category.update({
    ...(name && { name }),
    ...(description !== undefined && { description }),
  });

  return category;
};

// ── Delete Event Category ────────────────────────────────────
exports.deleteCategory = async (id) => {
  const category = await EventCategory.findByPk(id);
  if (!category) throw { status: 404, message: "Event category not found" };

  const inUse = await Event.count({ where: { category_id: id } });
  if (inUse > 0)
    throw {
      status: 400,
      message: `Cannot delete category. ${inUse} event(s) are using it`,
    };

  await category.destroy();
  return { message: "Event category deleted successfully." };
};

// ── Get All Registrations for an Event ──────────────────────
exports.getEventRegistrations = async (eventId) => {
  const event = await Event.findOne({ where: { id: eventId } });
  if (!event) throw { status: 404, message: "Event not found" };

  return await EventRegistration.findAll({
    where: { event_id: eventId },
    include: [
      {
        model: Member,
        as: "member",
        attributes: ["id", "first_name", "last_name", "email", "phone"],
        required: false,
      },
    ],
    order: [["registered_at", "ASC"]],
  });
};

// ── Register Member to Event ─────────────────────────────────
exports.registerMember = async (eventId, memberId) => {
  const event = await Event.findOne({ where: { id: eventId } });
  if (!event) throw { status: 404, message: "Event not found" };

  if (event.status !== "published")
    throw { status: 400, message: "Event is not open for registration" };

  if (event.registration_deadline && new Date() > event.registration_deadline)
    throw { status: 400, message: "Registration deadline has passed" };

  const member = await Member.findByPk(memberId);
  if (!member) throw { status: 404, message: "Member not found" };

  const existing = await EventRegistration.findOne({
    where: { event_id: eventId, member_id: memberId },
  });
  if (existing)
    throw { status: 409, message: "Member already registered for this event" };

  if (event.capacity) {
    const count = await EventRegistration.count({
      where: { event_id: eventId },
    });
    if (count >= event.capacity)
      throw { status: 400, message: "Event has reached full capacity" };
  }

  return await EventRegistration.create({
    event_id: eventId,
    member_id: memberId,
    registered_at: new Date(),
  });
};

// ── Unregister Member from Event ─────────────────────────────
exports.unregisterMember = async (eventId, memberId) => {
  const registration = await EventRegistration.findOne({
    where: { event_id: eventId, member_id: memberId },
  });
  if (!registration) throw { status: 404, message: "Registration not found" };

  await registration.destroy();
  return { message: "Member unregistered from event successfully." };
};
