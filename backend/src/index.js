const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const collegeRoutes = require('./routes/colleges');
const predictorRoutes = require('./routes/predictor');
const { errorHandler } = require('./middleware/errorHandler');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/colleges', collegeRoutes);
app.use('/api/predictor', predictorRoutes);

// Health check
app.get('/health', (req, res) => {
  res.send('College Discovery API is running healthy.');
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
