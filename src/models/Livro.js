import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Livro = sequelize.define('Livro', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'O título do livro é obrigatório.' }
    }
  },
  autor: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'O autor do livro é obrigatório.' }
    }
  },
  genero: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  anoPublicacao: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  sinopse: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  timestamps: true, // Adiciona createdAt e updatedAt automaticamente
});

export default Livro;
