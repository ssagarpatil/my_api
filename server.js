require('dotenv').config();
const cors = require('cors');
const express = require('express');

const {
  connectDB,
} = require('./config/db');

const employeeRoutes =
  require('./routes/employeeRoutes');

  const authRoutes =
  require('./routes/authRoutes');

const app = express();

// ==================================================
// JSON Middleware
// ==================================================
app.use(cors());

app.use(express.json());

app.use(authRoutes);

// ==================================================
// Employee Routes
// ==================================================

app.use(employeeRoutes);

// ==================================================
// Start Database + Server
// ==================================================

connectDB()
  .then(() => {
    app.listen(3000, () => {
      console.log(
        'Server running on port 3000'
      );
    });
  })
  .catch((error) => {
    console.error(
      'Server startup failed:',
      error
    );
  });