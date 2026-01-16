import { Response, Request } from 'express';
import { z } from 'zod';

import Personagem from '../models/Personagem';

const classes = ['GUERREIRO', 'LADINO', 'MAGO'] as const;
const racas = ['HUMANO', 'ELFO', 'ANAO'] as const;

const CreatePersonagemSchema = z.object({
  jogadoresId: z.string({
    required_error: 'jogadoresId é obrigatório',
    invalid_type_error: 'jogadoresId deve ser uma string',
  }),
  nome: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  raca: z.enum(racas),
  classe: z.enum(classes),
  level: z
    .number()
    .min(1, 'Level deve ser no mínimo 1')
    .max(12, 'Level deve ser no máximo 12'),
});

type CreatePersonagemType = z.infer<typeof CreatePersonagemSchema>;

const PersonagemController = {
  async getAll(req: Request, res: Response) {
    try {
      const personagens = await Personagem.findAll();

      return res.status(200).json(personagens);
    } catch (error) {
      console.error(`Internal Server Error: ${error}`);
      console.log(error);

      return res.status(500).json({ message: 'Erro interno no servidor' });
    }
  },

  async getById(req: Request, res: Response) {
    const { id } = req.params;

    try {
      const personagem = await Personagem.findByPk(id);

      if (!personagem) {
        return res.status(404).json({ message: 'Personagem não encontrado' });
      }

      return res.status(200).json(personagem);
    } catch (error) {
      console.error(`Internal Server Error: ${error}`);
      console.log(error);

      return res.status(500).json({ message: 'Erro interno no servidor' });
    }
  },

  async create(req: Request, res: Response) {
    const { personagem }: { personagem: CreatePersonagemType } = req.body;

    try {
      const { success, data, error } =
        CreatePersonagemSchema.safeParse(personagem);

      if (!success) {
        return res
          .status(400)
          .json({ message: 'Dados inválidos', errors: error.errors });
      }

      const maxOrdem: number = (await Personagem.max('order')) || 0;

      console.log(data);

      const newPersonagem = await Personagem.create({
        ...data,
        order: maxOrdem + 1,
      });

      return res.status(200).json(newPersonagem);
    } catch (error) {
      console.error(`Internal Server Error: ${error}`);
      console.log(error);

      return res.status(500).json({ message: 'Erro interno no servidor' });
    }
  },

  async delete(req: Request, res: Response) {
    const { id } = req.params;

    try {
      const personagem = await Personagem.findByPk(id);

      if (!personagem) {
        return res.status(404).json({ message: 'Personagem não encontrado' });
      }

      await Personagem.destroy({ where: { id } });

      return res
        .status(200)
        .json({ message: 'Personagem deletado com sucesso' });
    } catch (error) {
      console.error(`Internal Server Error: ${error}`);
      console.log(error);

      return res.status(500).json({ message: 'Erro interno no servidor' });
    }
  },
};

export default PersonagemController;
