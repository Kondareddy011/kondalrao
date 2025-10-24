const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  firstName: { 
    type: String, 
    required: true, 
    trim: true,
    maxlength: 50
  },
  lastName: { 
    type: String, 
    required: true, 
    trim: true,
    maxlength: 50
  },
  email: { 
    type: String, 
    required: true, 
    lowercase: true, 
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: { 
    type: String, 
    trim: true,
    maxlength: 20
  },
  subject: { 
    type: String, 
    required: true, 
    trim: true,
    maxlength: 200
  },
  message: { 
    type: String, 
    required: true, 
    trim: true,
    maxlength: 2000
  },
  inquiryType: { 
    type: String, 
    enum: ['general', 'technical-support', 'business-inquiry', 'partnership', 'feedback', 'other'], 
    default: 'general',
    required: true
  },
  status: { 
    type: String, 
    enum: ['new', 'in-progress', 'resolved', 'closed'], 
    default: 'new'
  },
  priority: { 
    type: String, 
    enum: ['low', 'medium', 'high', 'urgent'], 
    default: 'medium'
  },
  assignedTo: { 
    type: String, 
    trim: true,
    default: ''
  },
  response: { 
    type: String, 
    trim: true,
    default: ''
  },
  respondedAt: { 
    type: Date 
  },
  respondedBy: { 
    type: String, 
    trim: true,
    default: ''
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Update the updatedAt field before saving
contactSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for better query performance
contactSchema.index({ email: 1, createdAt: -1 });
contactSchema.index({ status: 1, priority: 1 });
contactSchema.index({ inquiryType: 1 });

module.exports = mongoose.model('Contact', contactSchema);
