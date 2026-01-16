import { Response, Request } from 'express';
import { z } from 'zod';

import Jogador from '../models/Jogador';
import Personagem from '../models/Personagem';

const CreateJogadorSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  apelido: z.string().nullable().optional(),
  login: z.string().nonempty('Login é obrigatório'),
  senha: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

type CreateJogadorType = z.infer<typeof CreateJogadorSchema>;

const JogadorController = {
  async getAll(req: Request, res: Response) {
    try {
      const jogadores = await Jogador.findAll();

      return res.status(200).json(jogadores);
    } catch (error) {
      console.error(`Internal Server Error: ${error}`);
      console.log(error);

      return res.status(500).json({ message: 'Erro interno no servidor' });
    }
  },

  async getById(req: Request, res: Response) {
    const { id } = req.params;

    try {
      const jogador = await Jogador.findByPk(id, {
        include: [
          {
            model: Personagem,
            as: 'personagens',
          },
        ],
      });

      if (!jogador) {
        return res.status(404).json({ message: 'Jogador não encontrado' });
      }

      return res.status(200).json(jogador);
    } catch (error) {
      console.error(`Internal Server Error: ${error}`);
      console.log(error);

      return res.status(500).json({ message: 'Erro interno no servidor' });
    }
  },

  async create(req: Request, res: Response) {
    const { jogador }: { jogador: CreateJogadorType } = req.body;

    try {
      const { success, data, error } = CreateJogadorSchema.safeParse(jogador);

      if (!success) {
        return res
          .status(400)
          .json({ message: 'Dados inválidos', errors: error.errors });
      }

      const newJogador = await Jogador.create(data);

      return res.status(200).json(newJogador);
    } catch (error) {
      console.error(`Internal Server Error: ${error}`);
      console.log(error);

      return res.status(500).json({ message: 'Erro interno no servidor' });
    }
  },
};

export default JogadorController;
