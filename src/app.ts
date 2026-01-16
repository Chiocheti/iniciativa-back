import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import cron from 'node-cron';

import router from './routes';

const app = express();
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

app.use(router);

cron.schedule('0 * * * *', () =>
  console.log(
    `Cron Modules Working every Hour: ${new Date().toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
    })}`,
  ),
);

export default app;
