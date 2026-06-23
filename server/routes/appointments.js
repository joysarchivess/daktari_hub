const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// Create appointment
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    const appointment = new Appointment({
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      age: payload.age,
      reason: payload.reason,
      department: payload.department,
      doctor: payload.doctor,
      doctorName: payload.doctorName || '',
      specialty: payload.specialty || '',
      date: payload.date,
      time: payload.time,
      fee: payload.fee,
      status: payload.status || 'Booked',
      bookedAt: payload.bookedAt || Date.now(),
      updatedAt: Date.now(),
      notifiedDoctors: payload.notifiedDoctors || []
    });

    const saved = await appointment.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create appointment' });
  }
});

// List appointments
router.get('/', async (req, res) => {
  try {
    const list = await Appointment.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
});

// Get single appointment
router.get('/:id', async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ error: 'Not found' });
    res.json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch appointment' });
  }
});

// Delete appointment
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Appointment.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete appointment' });
  }
});

module.exports = router;
