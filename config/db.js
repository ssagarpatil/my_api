const { MongoClient } = require('mongodb');

const client = new MongoClient(
  process.env.MONGODB_URI
);

let employeesCollection;
let usersCollection;

async function connectDB() {
  try {
    await client.connect();

    console.log(
      'MongoDB connected successfully'
    );

    const db = client.db(
      'employee_management'
    );

    employeesCollection =
      db.collection('employees');

    usersCollection =
      db.collection('users');

  } catch (error) {
    console.error(
      'MongoDB connection failed:',
      error
    );

    throw error;
  }
}

function getEmployeesCollection() {
  return employeesCollection;
}

function getUsersCollection() {
  return usersCollection;
}

module.exports = {
  connectDB,
  getEmployeesCollection,
  getUsersCollection,
};