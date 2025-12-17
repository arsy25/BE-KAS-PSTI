require('dotenv').config();
const express = require('express');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const kasRoutes = require('./routes/kasRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use('/api/users', userRoutes);
app.use('/api/kas', kasRoutes);

// default route
app.get('/', (req, res) => {
  res.json({ message: 'API KAS PSTI running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
