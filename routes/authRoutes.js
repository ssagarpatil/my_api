const express = require('express');

const {
  registerUser,
  loginUser,
} = require('../controllers/authController');

const router = express.Router();

// ================================
// REGISTER
// ================================

router.post(
  '/auth/register',
  registerUser
);

// ================================
// LOGIN
// ================================

router.post(
  '/auth/login',
  loginUser
);

module.exports = router;