const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole =require('../middleware/roleMiddleware');
const {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');

const router = express.Router();

// GET all employees
router.get(
  '/employees',
  authMiddleware,
  getEmployees
);
// GET one employee
router.get('/employees/:id',
    authMiddleware,
   getEmployeeById
  );

router.post(
  '/employees',
  authMiddleware,
  createEmployee
);

router.put(
  '/employees/:id',
  authMiddleware,
  updateEmployee
);

router.delete(
  '/employees/:id',
  authMiddleware,
  requireRole('admin'),
  deleteEmployee
);

module.exports = router;