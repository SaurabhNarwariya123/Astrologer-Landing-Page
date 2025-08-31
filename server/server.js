const express = require('express');
const cors = require('cors');
const { testimonials, stats, services } = require('./data');

const app = express();
const port = 3001;

app.use(cors());

app.get('/api/testimonials', (req, res) => res.json(testimonials));
app.get('/api/stats', (req, res) => res.json(stats));
app.get('/api/services', (req, res) => res.json(services));

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});