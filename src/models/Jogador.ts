import { Model, DataTypes } from 'sequelize';

import db from '.';

class Jogador extends Model {
  declare id: string;
  declare nome: string;
  declare apelido: string;
  declare login: string;
  declare senha: string;
}

Jogador.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      unique: true,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    apelido: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    login: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    senha: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize: db,
    tableName: 'jogadores',
    timestamps: false,
    underscored: true,
  },
);

export default Jogador;
