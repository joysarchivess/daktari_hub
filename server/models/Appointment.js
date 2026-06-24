const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    age: { type: Number },
    reason: { type: String },
    department: { type: String },
    doctor: { type: String },
    doctorName: { type: String },
    specialty: { type: String },
    date: { type: String },
    time: { type: String },
    fee: { type: Number },
    status: { type: String, default: 'Booked' },
    payment: {
      mpesaReceipt: { type: String },
      amount: { type: Number },
      phone: { type: String },
      merchantRequestId: { type: String },
      checkoutRequestId: { type: String },
      resultCode: { type: Number },
      raw: { type: Object },
    },
    bookedAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    notifiedDoctors: { type: [String], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Appointment', AppointmentSchema);
