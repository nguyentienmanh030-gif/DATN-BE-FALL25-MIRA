import express from 'express';
import connectDB from './src/common/configs/db.js';
import router from './src/routes/index.js';
import errorHandler from './src/common/middlewares/errorHandler.js';
import { HOST, PORT } from './src/common/configs/enviroments.js';

connectDB();
const app = express();
app.use(express.json());
app.use('/api', router);
app.use(errorHandler);
app.listen(PORT, HOST, () => {
    console.log(`Server running at: http://${HOST}:${PORT}/`);
});
