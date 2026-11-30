const mongoose = require('mongoose');
const Job = require('../models/Job');

// Créer un job

exports.createJob = async (req, res) => {
  try {
    const { title, description, budget, deadline, category } = req.body;
    
    // Validation explicite du budget demandée par le prof
    if (budget < 5) {
      return res.status(400).json({ message: 'Le budget doit être d\'au moins 5 DT.' });
    }

    const fakeUserId = new mongoose.Types.ObjectId(); 
    
    const job = await Job.create({
      title, description, budget, deadline, category, postedBy: fakeUserId
    });
    res.status(201).json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Récupérer tous les jobs
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Modifier un job (Update)
exports.updateJob = async (req, res) => {
  try {
    const { budget } = req.body;
    // Validation du budget
    if (budget && budget < 5) {
      return res.status(400).json({ message: 'Le budget minimum est de 5 DT' });
    }

    const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // Renvoie le job modifié
      runValidators: true // Applique les validations du modèle
    });

    if (!job) return res.status(404).json({ message: 'Job introuvable' });
    res.status(200).json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Supprimer un job (Delete)
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job introuvable' });
    res.status(200).json({ message: 'Job supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};