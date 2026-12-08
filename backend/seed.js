require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const Doctor = require('./models/Doctor');
const User = require('./models/User');

const sampleDoctors = [
  {
    name: 'Dr. Priya Sharma',
    specialization: 'Dermatology',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    name: 'Dr. Aarav Mehta',
    specialization: 'Cardiology',
    consultationFee: 800,
    isAvailable: true,
  },
  {
    name: 'Dr. Rohan Desai',
    specialization: 'Orthopedics',
    consultationFee: 700,
    isAvailable: true,
  },
  {
    name: 'Dr. Neha Patel',
    specialization: 'Pediatrics',
    consultationFee: 600,
    isAvailable: false,
  },
];

async function seed() {
  try {
    await connectDB();

    await Doctor.deleteMany({});
    const insertedDoctors = await Doctor.insertMany(sampleDoctors);
    console.log(`Seeded ${insertedDoctors.length} doctors.`);

    const doctorPassword = await bcrypt.hash('Doctor@123', 10);
    const patientPassword = await bcrypt.hash('Patient@123', 10);

    await User.findOneAndUpdate(
      { email: 'doctor@medislot.com' },
      {
        name: 'Dr. Priya Sharma',
        email: 'doctor@medislot.com',
        password: doctorPassword,
        phone: '9876543210',
        role: 'doctor',
      },
      { upsert: true, returnDocument: 'after', runValidators: true }
    );

    await User.findOneAndUpdate(
      { email: 'patient@medislot.com' },
      {
        name: 'Jiya Patel',
        email: 'patient@medislot.com',
        password: patientPassword,
        phone: '9876501234',
        role: 'patient',
      },
      { upsert: true, returnDocument: 'after', runValidators: true }
    );

    console.log('Seeded doctor (doctor@medislot.com / Doctor@123) and patient (patient@medislot.com / Patient@123).');
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
