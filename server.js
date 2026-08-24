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

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(
        `Server running on port ${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error(
      'Server startup failed:',
      error
    );
  });