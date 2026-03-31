const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory "database" for demo
let data = []; // Each item: { id: number, name: string, value: string }

// Helper function to generate unique IDs
const getNextId = () => (data.length ? data[data.length - 1].id + 1 : 1);

// GET all data
app.get('/data', (req, res) => {
  res.json(data);
});

// POST new record
app.post('/data', (req, res) => {
  const { name, value } = req.body;
  const newRecord = { id: getNextId(), name, value };
  data.push(newRecord);
  res.json({ message: 'Record has been saved.', record: newRecord });
});

// PUT update existing record
app.put('/data/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, value } = req.body;
  const recordIndex = data.findIndex(r => r.id === id);
  if (recordIndex === -1) {
    return res.status(404).json({ message: 'Record not found.' });
  }
  data[recordIndex] = { id, name, value };
  res.json({ message: 'Record updated.', record: data[recordIndex] });
});

// Start server
app.listen(port, () => console.log(`Server running on port ${port}`));