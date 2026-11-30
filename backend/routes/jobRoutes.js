const express = require('express');
const router = express.Router();
const { 
  createJob, 
  getJobs, 
  updateJob, 
  deleteJob 
} = require('../controllers/jobController');

router.get('/', getJobs);
router.post('/', createJob);
router.put('/:id', updateJob);    // <-- Ajouté
router.delete('/:id', deleteJob); // <-- Ajouté

module.exports = router;