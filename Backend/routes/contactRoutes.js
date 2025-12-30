const express = require('express');
const router = express.Router();

const { contactFrom, getUserById, deleteUserById } = require('../controllers/contactController');

// POST: create a new contact
router.post('/api/contact', contactFrom);

// GET: get a contact by ID
router.get('/api/contact/:id', getUserById);

// DELETE: delete a contact by ID
router.delete('/api/contact/:id', deleteUserById);

module.exports = router;
