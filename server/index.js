 const express = require('express');
 const cors = require('cors');
 const dotenv = require('dotenv');
 const { connectToDatabase } = require('./db/connection');
 
 dotenv.config();
 
 const app = express();
 
 app.use(cors());
 app.use(express.json());
 
// Routes
const authRoutes = require('./routes/auth');
const technologyRoutes = require('./routes/technology');
const innovationsRoutes = require('./routes/innovations');
const productGuideRoutes = require('./routes/productGuide');
const resourcesRoutes = require('./routes/resources');
const contactRoutes = require('./routes/contact');

app.use('/api/auth', authRoutes);
app.use('/api/technology', technologyRoutes);
app.use('/api/innovations', innovationsRoutes);
app.use('/api/product-guide', productGuideRoutes);
app.use('/api/resources', resourcesRoutes);
app.use('/api/contact', contactRoutes);
 
 app.get('/api/health', (req, res) => {
   res.json({ status: 'ok', service: 'agrihub-backend' });
 });
 
 const PORT = process.env.PORT || 5000;
 connectToDatabase().then(() => {
   app.listen(PORT, () => {
     console.log(`Server running on port ${PORT}`);
   });
 });
 

