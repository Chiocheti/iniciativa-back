import { Router } from 'express';

import jogadorRouter from './jogador.router';
import personagemRouter from './personagem.router';

const router = Router();

router.use('/jogadores', jogadorRouter);
router.use('/personagens', personagemRouter);

export default router;
