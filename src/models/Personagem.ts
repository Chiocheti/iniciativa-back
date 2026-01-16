import { Model, DataTypes } from 'sequelize';

import db from '.';
import Jogador from './Jogador';

class Personagem extends Model {
  declare id: string;
  declare jogadoresId: string;
  declare nome: string;
  declare raca: string;
  declare classe: string;
  declare level: number;
  declare order: number;
}

Personagem.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      unique: true,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
    },
    jogadoresId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'jogadores',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    raca: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    classe: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize: db,
    tableName: 'personagens',
    timestamps: false,
    underscored: true,
  },
);

Jogador.hasMany(Personagem, {
  foreignKey: 'jogadores_id',
  as: 'personagens',
});

Personagem.belongsTo(Jogador, {
  foreignKey: 'jogadores_id',
  as: 'jogador',
});

export default Personagem;
