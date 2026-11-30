const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true, minlength: 20 },
  budget: { type: Number, required: true, min: 5 },
  deadline: { type: Date, required: true },
  category: { type: String, default: 'other' },
  status: { type: String, enum: ['open', 'assigned', 'completed'], default: 'open' },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);