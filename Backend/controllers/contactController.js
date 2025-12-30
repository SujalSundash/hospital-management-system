const { default: mongoose } = require('mongoose');
const Contact = require('../models/ContactModel');

const contactFrom = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    console.log('Incoming contact:', req.body);
    const savedContact = await Contact.create({ name, email, message });
    console.log('Saved to DB:', savedContact);

    res.status(201).json({ data: savedContact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }

    const contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    res.status(200).json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteUserById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid id" });
  }

  try {
    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({ message: 'Contact not deleted' });
    }

    res.status(200).json({ message: "Contact deleted successfully", contact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports =  {contactFrom, getUserById, deleteUserById} ;
