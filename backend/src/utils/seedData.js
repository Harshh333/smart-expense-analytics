/**
 * Seed script — populates the database with realistic sample expenses
 * spanning the last few months, so charts/analytics have data to show
 * immediately after cloning the repo.
 *
 * Usage: npm run seed   (from the backend/ folder)
 * WARNING: this clears all existing expenses before inserting new ones.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Expense = require('../models/Expense');
const { CATEGORIES, PAYMENT_METHODS } = require('../config/categories');

const titlesByCategory = {
  'Food & Dining': ['Lunch at cafe', 'Dinner with friends', 'Coffee', 'Pizza order'],
  Transportation: ['Cab ride', 'Fuel', 'Metro card recharge', 'Bus pass'],
  'Housing & Rent': ['Monthly rent', 'Maintenance fee'],
  Utilities: ['Electricity bill', 'Water bill', 'Internet bill', 'Mobile recharge'],
  Groceries: ['Weekly groceries', 'Vegetables & fruits', 'Supermarket run'],
  Healthcare: ['Doctor visit', 'Pharmacy', 'Health checkup'],
  Entertainment: ['Movie tickets', 'Concert tickets', 'Streaming subscription'],
  Shopping: ['New shoes', 'Clothes shopping', 'Electronics purchase'],
  Education: ['Online course', 'Books', 'Tuition fee'],
  Travel: ['Flight tickets', 'Hotel booking', 'Weekend trip'],
  Insurance: ['Health insurance premium', 'Car insurance'],
  Investments: ['Mutual fund SIP', 'Stock purchase'],
  'Personal Care': ['Haircut', 'Skincare products', 'Gym membership'],
  Subscriptions: ['Netflix', 'Spotify', 'Cloud storage'],
  'Gifts & Donations': ['Birthday gift', 'Charity donation'],
  Other: ['Miscellaneous expense', 'ATM withdrawal'],
};

const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomAmount = (min, max) => Math.round((Math.random() * (max - min) + min) * 100) / 100;
const randomDateInLastNMonths = (n) => {
  const now = new Date();
  const past = new Date(now.getFullYear(), now.getMonth() - n, 1);
  const randomTime = past.getTime() + Math.random() * (now.getTime() - past.getTime());
  return new Date(randomTime);
};

const generateExpenses = (count) => {
  const expenses = [];
  for (let i = 0; i < count; i++) {
    const category = randomFrom(CATEGORIES);
    const title = randomFrom(titlesByCategory[category]);
    expenses.push({
      title,
      amount: randomAmount(50, 5000),
      category,
      paymentMethod: randomFrom(PAYMENT_METHODS),
      date: randomDateInLastNMonths(6),
      notes: '',
      isRecurring: Math.random() < 0.15,
      tags: [],
    });
  }
  return expenses;
};

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('Clearing existing expenses...');
    await Expense.deleteMany({});

    console.log('Generating sample expenses...');
    const sampleExpenses = generateExpenses(120);

    await Expense.insertMany(sampleExpenses);
    console.log(`Successfully seeded ${sampleExpenses.length} expenses!`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
