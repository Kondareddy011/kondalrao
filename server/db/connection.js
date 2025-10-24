 const mongoose = require('mongoose');
 
 const connectToDatabase = async () => {
   const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agrihub';
   try {
     await mongoose.connect(uri, {
       autoIndex: true
     });
     console.log('MongoDB connected');
   } catch (err) {
     console.error('MongoDB connection error:', err.message);
     process.exit(1);
   }
 };
 
 module.exports = { connectToDatabase };
 

