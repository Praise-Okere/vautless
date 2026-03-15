import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Routes
import apiRoutes from './routes/api';
app.use('/api', apiRoutes);

// Database/Storage connection could be initialized here

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
