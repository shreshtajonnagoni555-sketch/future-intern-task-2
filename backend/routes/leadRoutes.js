const express = require('express');
const {
  getAllLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  addNote,
  deleteNote,
  getDashboardStats,
} = require('../controllers/leadController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Protected routes - require JWT authentication
router.get('/stats', protect, getDashboardStats);
router.get('/', protect, getAllLeads);
router.get('/:id', protect, getLead);
router.post('/', protect, createLead);
router.put('/:id', protect, updateLead);
router.delete('/:id', protect, deleteLead);

// Notes routes
router.post('/:id/notes', protect, addNote);
router.delete('/:id/notes/:noteId', protect, deleteNote);

module.exports = router;
