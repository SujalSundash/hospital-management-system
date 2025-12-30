const Appointment = require('../models/appointmentModel');

// POST: book a new appointment
const bookAppointment = async (req, res) => {
  try {
    const response = req.body;
    const newAppointment = await Appointment.create(response);
    res.status(201).json({ message: 'Appointment booked successfully', data: newAppointment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to book appointment' });
  }
};

// GET: get all appointments
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch appointments' });
  }
};

// PUT: update appointment status
const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await Appointment.findByIdAndUpdate(id, { status }, { new: true });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update status' });
  }
};

// DELETE: delete an appointment
const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    await Appointment.findByIdAndDelete(id);
    res.status(200).json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete appointment' });
  }
};

module.exports = { bookAppointment, getAppointments, updateStatus, deleteAppointment };
