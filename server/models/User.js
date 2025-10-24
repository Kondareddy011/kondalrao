 const mongoose = require('mongoose');
 
 const userSchema = new mongoose.Schema({
   firstName: { type: String, required: true, trim: true },
   lastName: { type: String, required: true, trim: true },
   email: { type: String, required: true, unique: true, lowercase: true, index: true },
   phone: { type: String, default: '' },
   userType: { type: String, enum: ['farmer','agricultural-business','researcher','consultant','student'], default: 'farmer' },
   farmName: { type: String, default: '' },
   location: { type: String, default: '' },
   passwordHash: { type: String, required: true },
   createdAt: { type: Date, default: Date.now }
 });
 
 module.exports = mongoose.model('User', userSchema);
 

