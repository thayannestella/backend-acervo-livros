import Livro from '../models/Livro.js';

class LivroController {
  async listarTodos(req, res) {
    try {
      const livros = await Livro.findAll({
        order: [['createdAt', 'DESC']]
      });
      return res.status(200).json(livros);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar livros.', details: error.message });
    }
  }

  async buscarPorId(req, res) {
    try {
      const { id } = req.params;
      const livro = await Livro.findByPk(id);
      if (!livro) {
        return res.status(404).json({ error: 'Livro não encontrado.' });
      }
      return res.status(200).json(livro);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar livro.', details: error.message });
    }
  }

  async criar(req, res) {
    try {
      const { titulo, autor, genero, anoPublicacao, sinopse } = req.body;
      const novoLivro = await Livro.create({
        titulo,
        autor,
        genero,
        anoPublicacao,
        sinopse
      });
      return res.status(201).json(novoLivro);
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const mensagens = error.errors.map(err => err.message);
        return res.status(400).json({ error: 'Falha na validação.', messages: mensagens });
      }
      return res.status(500).json({ error: 'Erro ao criar livro.', details: error.message });
    }
  }

  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { titulo, autor, genero, anoPublicacao, sinopse } = req.body;
      
      const livro = await Livro.findByPk(id);
      if (!livro) {
        return res.status(404).json({ error: 'Livro não encontrado.' });
      }

      await livro.update({
        titulo,
        autor,
        genero,
        anoPublicacao,
        sinopse
      });

      return res.status(200).json(livro);
    } catch (error) {
      if (error.name === 'SequelizeValidationError') {
        const mensagens = error.errors.map(err => err.message);
        return res.status(400).json({ error: 'Falha na validação.', messages: mensagens });
      }
      return res.status(500).json({ error: 'Erro ao atualizar livro.', details: error.message });
    }
  }

  async excluir(req, res) {
    try {
      const { id } = req.params;
      const livro = await Livro.findByPk(id);
      if (!livro) {
        return res.status(404).json({ error: 'Livro não encontrado.' });
      }

      await livro.destroy();
      return res.status(200).json({ message: 'Livro excluído com sucesso.' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao excluir livro.', details: error.message });
    }
  }
}

export default new LivroController();
