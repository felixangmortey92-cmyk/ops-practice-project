const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const properties = [
  { id: 1, title: 'Beach House', price: 250000 },
  { id: 2, title: 'Mountain Cabin', price: 150000 }
];

app.get('/api/properties', (req, res) => {
  res.json(properties);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;