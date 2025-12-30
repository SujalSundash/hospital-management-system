const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    department: { type: String, required: true },
    doctor: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model('appointment', appointmentSchema);
