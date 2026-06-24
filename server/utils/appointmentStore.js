const fs = require('fs').promises;
const path = require('path');
const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');

const dataDir = path.join(__dirname, '..', 'data');
const appointmentsFile = path.join(dataDir, 'appointments.json');

async function ensureAppointmentsFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(appointmentsFile);
  } catch {
    await fs.writeFile(appointmentsFile, '[]', 'utf8');
  }
}

async function readAppointmentsFile() {
  await ensureAppointmentsFile();
  const raw = await fs.readFile(appointmentsFile, 'utf8');
  try {
    return JSON.parse(raw || '[]');
  } catch {
    return [];
  }
}

async function writeAppointmentsFile(data) {
  await ensureAppointmentsFile();
  await fs.writeFile(appointmentsFile, JSON.stringify(data, null, 2), 'utf8');
}

function isMongoConnected() {
  return mongoose.connection && mongoose.connection.readyState === 1;
}

async function createAppointment(payload) {
  if (isMongoConnected()) {
    const appointment = new Appointment(payload);
    return appointment.save();
  }

  const appointments = await readAppointmentsFile();
  const saved = {
    ...payload,
    _id: `local-${Date.now()}`,
    id: payload.id || `A-${Date.now()}`,
    status: payload.status || 'Booked',
    bookedAt: payload.bookedAt ? new Date(payload.bookedAt) : new Date(),
    updatedAt: new Date(),
    notifiedDoctors: payload.notifiedDoctors || [],
  };
  appointments.push(saved);
  await writeAppointmentsFile(appointments);
  return saved;
}

async function listAppointments() {
  if (isMongoConnected()) {
    return Appointment.find().sort({ createdAt: -1 });
  }
  return (await readAppointmentsFile()).sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));
}

async function getAppointmentById(id) {
  if (isMongoConnected()) {
    return Appointment.findById(id);
  }
  const appointments = await readAppointmentsFile();
  return appointments.find((appt) => appt._id === id || appt.id === id);
}

async function deleteAppointmentById(id) {
  if (isMongoConnected()) {
    return Appointment.findByIdAndDelete(id);
  }
  const appointments = await readAppointmentsFile();
  const updated = appointments.filter((appt) => appt._id !== id && appt.id !== id);
  await writeAppointmentsFile(updated);
  return { ok: true };
}

async function updateAppointmentById(id, updates) {
  if (isMongoConnected()) {
    if (mongoose.Types.ObjectId.isValid(id)) {
      return Appointment.findByIdAndUpdate(id, updates, { new: true });
    }
    return Appointment.findOneAndUpdate({ id }, updates, { new: true });
  }

  const appointments = await readAppointmentsFile();
  const idx = appointments.findIndex((appt) => appt._id === id || appt.id === id);
  if (idx === -1) return null;
  appointments[idx] = {
    ...appointments[idx],
    ...updates,
    updatedAt: new Date(),
  };
  await writeAppointmentsFile(appointments);
  return appointments[idx];
}

module.exports = {
  createAppointment,
  listAppointments,
  getAppointmentById,
  deleteAppointmentById,
  updateAppointmentById,
};
