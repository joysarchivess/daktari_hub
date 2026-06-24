require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/daktari_hub';

async function connectDb() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    console.warn('Falling back to in-memory MongoDB for local testing');
    const memoryServer = await MongoMemoryServer.create();
    const uri = memoryServer.getUri();
    await mongoose.connect(uri);
    console.log('Connected to in-memory MongoDB');
  }
}

connectDb().catch((err) => console.error('Failed to connect to MongoDB:', err));

app.get('/', (req, res) => res.json({ ok: true, message: 'Daktari Hub API' }));

// Mount payments routes (M-Pesa integration)
try {
  const paymentsRouter = require('./routes/payments');
  app.use('/api/payments', paymentsRouter);
} catch (e) {
  console.warn('Payments router not available:', e.message);
}

// Mount appointments routes to support test appointment creation and retrieval
try {
  const appointmentsRouter = require('./routes/appointments');
  app.use('/api/appointments', appointmentsRouter);
} catch (e) {
  console.warn('Appointments router not available:', e.message);
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on http://192.168.100.4:${PORT}` ));
