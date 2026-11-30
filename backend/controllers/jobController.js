const Job = require('../models/Job');

// Créer un job
exports.createJob = async (req, res) => {
  try {
    const { title, description, budget, deadline, category } = req.body;
    // On met un ID factice pour l'instant (en attendant que Student 1 finisse l'Auth)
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