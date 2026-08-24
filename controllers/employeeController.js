const { ObjectId } = require('mongodb');

function isValidObjectId(id) {
  return ObjectId.isValid(id);
}
const {
  getEmployeesCollection,
} = require('../config/db');

// ==================================================
// GET ALL EMPLOYEES
// ==================================================

async function getEmployees(req, res) {
  try {
    const employeesCollection =
      getEmployeesCollection();

    const employees = await employeesCollection
      .find()
      .toArray();

    res.status(200).json({
      employees: employees,
    });
  } catch (error) {
    console.error(
      'Get employees error:',
      error
    );

    res.status(500).json({
      message: 'Failed to get employees',
    });
  }
}

// ==================================================
// GET ONE EMPLOYEE
// ==================================================

async function getEmployeeById(req, res) {
  try {
    const employeesCollection =
      getEmployeesCollection();

if (!isValidObjectId(req.params.id)) {
  return res.status(400).json({
    message: 'Invalid employee ID',
  });
}

const employeeId =
  new ObjectId(req.params.id);

    const employee =
      await employeesCollection.findOne({
        _id: employeeId,
      });

    if (!employee) {
      return res.status(404).json({
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      employee: employee,
    });
  } catch (error) {
    console.error(
      'Get employee error:',
      error
    );

    res.status(500).json({
      message: 'Failed to get employee',
    });
  }
}

// ==================================================
// CREATE EMPLOYEE
// ==================================================

async function createEmployee(req, res) {
  try {
    const { name, role, email } = req.body;

    // Name validation
    if (!name || name.trim() === '') {
      return res.status(400).json({
        message: 'Name is required',
      });
    }

    // Role validation
    if (!role || role.trim() === '') {
      return res.status(400).json({
        message: 'Role is required',
      });
    }

    // Email validation
   // Email required
if (!email || email.trim() === '') {
  return res.status(400).json({
    message: 'Email is required',
  });
}

// Email format
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email.trim())) {
  return res.status(400).json({
    message: 'Please enter a valid email',
  });
}

    const employeesCollection =
      getEmployeesCollection();

    const result =
      await employeesCollection.insertOne({
        name: name.trim(),
        role: role.trim(),
        email: email.trim(),
      });

    res.status(201).json({
      message: 'Employee created successfully',
      insertedId: result.insertedId,
    });

  } catch (error) {
    console.error(
      'Create employee error:',
      error
    );

    res.status(500).json({
      message: 'Failed to create employee',
    });
  }
}
// ==================================================
// UPDATE EMPLOYEE
// ==================================================

async function updateEmployee(req, res) {
  try {
    const employeesCollection =
      getEmployeesCollection();

    if (!isValidObjectId(req.params.id)) {
  return res.status(400).json({
    message: 'Invalid employee ID',
  });
}

const employeeId =
  new ObjectId(req.params.id);

    const {
      name,
      role,
      email,
    } = req.body;

    const result =
      await employeesCollection.updateOne(
        {
          _id: employeeId,
        },
        {
          $set: {
            name: name,
            role: role,
            email: email,
          },
        }
      );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Employee not found',
      });
    }

    const updatedEmployee =
      await employeesCollection.findOne({
        _id: employeeId,
      });

    res.status(200).json({
      message: 'Employee updated successfully',
      employee: updatedEmployee,
    });
  } catch (error) {
    console.error(
      'Update employee error:',
      error
    );

    res.status(500).json({
      message: 'Failed to update employee',
    });
  }
}

// ==================================================
// DELETE EMPLOYEE
// ==================================================

async function deleteEmployee(req, res) {
  try {
    const employeesCollection =
      getEmployeesCollection();

   if (!isValidObjectId(req.params.id)) {
  return res.status(400).json({
    message: 'Invalid employee ID',
  });
}

const employeeId =
  new ObjectId(req.params.id);

    const result =
      await employeesCollection.deleteOne({
        _id: employeeId,
      });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    console.error(
      'Delete employee error:',
      error
    );

    res.status(500).json({
      message: 'Failed to delete employee',
    });
  }
}

// ==================================================
// EXPORT CONTROLLERS
// ==================================================

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};