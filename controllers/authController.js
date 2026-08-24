const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {
  getUsersCollection,
} = require('../config/db');

// ==================================================
// REGISTER USER
// ==================================================

async function registerUser(req, res) {
  try {
    const {
      name,
      email,
      password,
      role,
    } = req.body;

    // -------------------------------
    // Validation
    // -------------------------------

    if (!name || name.trim() === '') {
      return res.status(400).json({
        message: 'Name is required',
      });
    }

    if (!email || email.trim() === '') {
      return res.status(400).json({
        message: 'Email is required',
      });
    }

    if (!password || password.length < 6) {
      return res.status(400).json({
        message:
          'Password must be at least 6 characters',
      });
    }

    // -------------------------------
    // Users collection
    // -------------------------------

    const usersCollection =
      getUsersCollection();

    // -------------------------------
    // Check duplicate email
    // -------------------------------

    const existingUser =
      await usersCollection.findOne({
        email: email.trim().toLowerCase(),
      });

    if (existingUser) {
      return res.status(409).json({
        message: 'Email already registered',
      });
    }

    // -------------------------------
    // Hash password
    // -------------------------------

    const passwordHash =
      await bcrypt.hash(password, 10);

    // -------------------------------
    // Create user
    // -------------------------------

    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash: passwordHash,
      role: role || 'user',
    };

    // -------------------------------
    // Save user
    // -------------------------------

    const result =
      await usersCollection.insertOne(
        newUser
      );

    // -------------------------------
    // Response
    // -------------------------------

    res.status(201).json({
      message: 'User registered successfully',
      userId: result.insertedId,
    });

  } catch (error) {
    console.error(
      'Register user error:',
      error
    );

    res.status(500).json({
      message: 'Failed to register user',
    });
  }
}

async function loginUser(req, res) {
  try {
    const {
      email,
      password,
    } = req.body;

    // -------------------------------
    // Validation
    // -------------------------------

    if (!email || email.trim() === '') {
      return res.status(400).json({
        message: 'Email is required',
      });
    }

    if (!password || password.trim() === '') {
      return res.status(400).json({
        message: 'Password is required',
      });
    }

    // -------------------------------
    // Find user
    // -------------------------------

    const usersCollection =
      getUsersCollection();

    const user =
      await usersCollection.findOne({
        email: email.trim().toLowerCase(),
      });

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    // -------------------------------
    // Compare password
    // -------------------------------

    const passwordMatch =
      await bcrypt.compare(
        password,
        user.passwordHash
      );

    if (!passwordMatch) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    // -------------------------------
    // Create JWT
    // -------------------------------

    const token = jwt.sign(
      {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d',
      }
    );

    // -------------------------------
    // Response
    // -------------------------------

    res.status(200).json({
      message: 'Login successful',
      token: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error(
      'Login error:',
      error
    );

    res.status(500).json({
      message: 'Failed to login',
    });
  }
}

// ==================================================
// EXPORT
// ==================================================

module.exports = {
  registerUser,
  loginUser,
};