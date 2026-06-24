const express = require('express');
const router = express.Router();
const appointmentStore = require('../utils/appointmentStore');

// Create appointment
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    const saved = await appointmentStore.createAppointment({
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
      bookedAt: payload.bookedAt || new Date(),
      updatedAt: new Date(),
      notifiedDoctors: payload.notifiedDoctors || [],
      id: payload.id,
    });
    res.status(201).json(saved);
  } catch (err) {
    console.error('Appointment creation failed:', err.message);
    res.status(500).json({ error: 'Failed to create appointment', details: err.message });
  }
});

// List appointments
router.get('/', async (req, res) => {
  try {
    const list = await appointmentStore.listAppointments();
    res.json(list);
  } catch (err) {
    console.error('Failed to fetch appointments:', err.message);
    res.status(500).json({ error: 'Failed to fetch appointments', details: err.message });
  }
});

// Get single appointment
router.get('/:id', async (req, res) => {
  try {
    const appt = await appointmentStore.getAppointmentById(req.params.id);
    if (!appt) return res.status(404).json({ error: 'Not found' });
    res.json(appt);
  } catch (err) {
    console.error('Failed to fetch appointment:', err.message);
    res.status(500).json({ error: 'Failed to fetch appointment', details: err.message });
  }
});

// Delete appointment
router.delete('/:id', async (req, res) => {
  try {
    const removed = await appointmentStore.deleteAppointmentById(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) {
    console.error('Failed to delete appointment:', err.message);
    res.status(500).json({ error: 'Failed to delete appointment', details: err.message });
  }
});

module.exports = router;
