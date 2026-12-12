import express from 'express';
import cookieParser from 'cookie-parser';
import config from './config.js';
import { connect } from './models/index.js';
import requireAuth from './middleware/requireAuth.js';
import errorHandler from './middleware/errorHandler.js';
import authRoutes from './routes/auth.js';
import docRoutes from './routes/docs.js';
import chatRoutes from './routes/chat.js';

await connect(config.mongoUri);
const app = express();
app.use(express.json({ limit: '20kb' }), cookieParser());
app.use('/api', authRoutes);                          
app.use('/api', requireAuth, docRoutes, chatRoutes);  
app.use(express.static('dist'));
app.use(errorHandler);
app.listen(config.port, () => console.log(`http://localhost:${config.port}`));
