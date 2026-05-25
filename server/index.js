import express from 'express';
import cors from 'cors';
import puzzlesRouter from './routes/puzzles.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/puzzles', puzzlesRouter);

app.listen(PORT, () => {
  console.log(`Adrift server running on http://localhost:${PORT}`);
});
