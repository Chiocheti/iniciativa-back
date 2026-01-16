import { Router, Request, Response } from 'express';

import JogadorController from '../controllers/Jogador.Controller';

const jogadorRouter = Router();

jogadorRouter.get('/', async (req: Request, res: Response) => {
  await JogadorController.getAll(req, res);
});

jogadorRouter.get('/:id', async (req: Request, res: Response) => {
  await JogadorController.getById(req, res);
});

jogadorRouter.post('/', async (req: Request, res: Response) => {
  await JogadorController.create(req, res);
});

export default jogadorRouter;
