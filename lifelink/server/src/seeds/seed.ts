import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { env } from '../config/env.js';

const seedUsers = [
  { name: 'Admin User', email: 'admin@lifelink.dev', password: 'Admin@123', role: 'admin' },
  { name: 'Hospital Admin', email: 'hospital@lifelink.dev', password: 'Hospital@123', role: 'hospital' },
  { name: 'Blood Bank Admin', email: 'bank@lifelink.dev', password: 'Bank@123', role: 'blood_bank' },
  { name: 'Donor User', email: 'donor@lifelink.dev', password: 'Donor@123', role: 'donor' },
  { name: 'Patient User', email: 'patient@lifelink.dev', password: 'Patient@123', role: 'patient' },
];

async function main() {
  await mongoose.connect(env.mongoUri);

  await User.deleteMany({});

  for (const user of seedUsers) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    await User.create({
      ...user,
      password: hashedPassword,
      city: 'Patna',
      isVerified: true,
    });
  }

  console.log('Seed data inserted successfully');
  process.exit(0);
}

main().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
