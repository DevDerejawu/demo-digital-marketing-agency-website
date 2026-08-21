import express from 'express';
const app = express();

app.use(express.json());

app.post('/api/send-form', (req, res) => {
  console.log('📥 Received:', req.body);
  res.json({ success: true, message: 'Test OK' });
});

app.listen(3000, () => console.log('Server on http://localhost:3000'));