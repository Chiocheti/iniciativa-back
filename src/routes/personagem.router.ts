import { Router, Request, Response } from 'express';

import PersonagemController from '../controllers/Personagem.Controller';

const personagemRouter = Router();

personagemRouter.get('/', async (req: Request, res: Response) => {
  await PersonagemController.getAll(req, res);
});

personagemRouter.get('/:id', async (req: Request, res: Response) => {
  await PersonagemController.getById(req, res);
});

personagemRouter.post('/', async (req: Request, res: Response) => {
  await PersonagemController.create(req, res);
});

personagemRouter.delete('/:id', async (req: Request, res: Response) => {
  await PersonagemController.delete(req, res);
});

export default personagemRouter;
