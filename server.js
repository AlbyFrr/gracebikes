import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5001;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Helper to read database
const readDB = () => {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading db.json, returning empty array:', error);
    return [];
  }
};

// Helper to write database
const writeDB = (data) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing to db.json:', error);
  }
};

// GET all bikes
app.get('/api/bikes', (req, res) => {
  res.json(readDB());
});

// POST a new bike
app.post('/api/bikes', (req, res) => {
  const bikes = readDB();
  const newBike = req.body;
  
  // Ensure new bike has unique ID
  const nextId = bikes.length > 0 ? Math.max(...bikes.map(b => b.id)) + 1 : 1;
  const bikeToAdd = { id: nextId, ...newBike };
  
  bikes.push(bikeToAdd);
  writeDB(bikes);
  
  res.status(201).json(bikeToAdd);
});

// PUT (update) an existing bike
app.put('/api/bikes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bikes = readDB();
  const bikeIndex = bikes.findIndex(b => b.id === id);
  
  if (bikeIndex === -1) {
    return res.status(404).json({ error: 'Bike not found' });
  }
  
  // Update details (preserving the original ID)
  bikes[bikeIndex] = { id, ...req.body };
  writeDB(bikes);
  
  res.json(bikes[bikeIndex]);
});

// DELETE a bike
app.delete('/api/bikes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bikes = readDB();
  const filteredBikes = bikes.filter(b => b.id !== id);
  
  if (bikes.length === filteredBikes.length) {
    return res.status(404).json({ error: 'Bike not found' });
  }
  
  writeDB(filteredBikes);
  res.json({ success: true, message: 'Bike deleted successfully' });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`JSON DB API server running at http://127.0.0.1:${PORT}`);
});
