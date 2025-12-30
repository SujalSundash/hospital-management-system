const express = require('express');
const router = express.Router();
const { bookAppointment, getAppointments, updateStatus, deleteAppointment } = require('../controllers/appointmentController');

// POST: book a new appointment
router.post('/', bookAppointment);

// GET: fetch all appointments (for admin panel)
router.get('/', getAppointments);

// PUT: update appointment status
router.put('/:id', updateStatus);

// DELETE: delete appointment
router.delete('/:id', deleteAppointment);

module.exports = router;
