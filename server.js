import express from 'express';
import cors from 'cors';
import tasksRouter from './src/routes/tasks.router.js';
import { getInsights } from './src/services/insight.service.js';

const app = express();

app.use(express.json());
app.use(cors());
app.use('/tasks', tasksRouter);

app.get('/insights', async (req, res) => {
  try {
    const data = await getInsights();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to compute insights' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
