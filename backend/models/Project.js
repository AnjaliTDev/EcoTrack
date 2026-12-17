
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    location: {
      type: String,
      required: true,
      trim: true
    },
    target: {
      type: Number,
      required: true,
      min: 1
    },
    planted: {
      type: Number,
      required: true,
      min: 0
    },
    status: {
      type: String,
      enum: ['Active', 'Completed'],
      default: 'Active'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
