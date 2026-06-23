require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const appointmentsRouter = require('./routes/appointments');
const paymentsRouter = require('./routes/payments');

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/daktari_hub';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

app.use('/api/appointments', appointmentsRouter);
app.use('/api/payments', paymentsRouter);

app.get('/', (req, res) => res.json({ ok: true, message: 'Daktari Hub API' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
