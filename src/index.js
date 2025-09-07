import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes/index.js';

dotenv.config();
const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

const PORT = process.env.PORT || 3000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/urlshort';

mongoose.connect(MONGO).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error', err);
  process.exit(1);
});

app.use(routes);

app.get('/', (_req, res) => res.json({ ok: true, message: "URL Shortener with Analytics" }));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
