import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';
import livroRoutes from './routes/livroRoutes.js';

// Models para alimentar dados de teste
import Livro from './models/Livro.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Registro das rotas
app.use('/api/livros', livroRoutes);

// Rota de teste de saúde da API
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Servidor rodando perfeitamente!' });
});

// Sincronizar banco de dados e inicializar dados mockados
const iniciarServidor = async () => {
  try {
    // Sincroniza o banco de dados (cria as tabelas se não existirem)
    await sequelize.sync({ force: false }); // Use force: true se quiser resetar a cada reinicialização
    console.log('Banco de dados SQLite sincronizado com sucesso.');

    // Alimentando dados de exemplo se as tabelas estiverem vazias
    const contagemLivros = await Livro.count();
    if (contagemLivros === 0) {
      await Livro.bulkCreate([
        {
          titulo: 'Dom Casmurro',
          autor: 'Machado de Assis',
          genero: 'Romance',
          anoPublicacao: 1899,
          sinopse: 'Um dos maiores clássicos da literatura brasileira, que narra a história de Bentinho e a dúvida eterna sobre a fidelidade de Capitu.'
        },
        {
          titulo: '1984',
          autor: 'George Orwell',
          genero: 'Distopia',
          anoPublicacao: 1949,
          sinopse: 'Uma das obras mais influentes do século XX, que apresenta uma sociedade sob vigilância constante do Grande Irmão.'
        },
        {
          titulo: 'O Pequeno Príncipe',
          autor: 'Antoine de Saint-Exupéry',
          genero: 'Fábula',
          anoPublicacao: 1943,
          sinopse: 'Uma história mágica e profunda sobre amizade, amor, perda e a essência da vida humana, contada sob a perspectiva de um jovem príncipe.'
        }
      ]);
      console.log('Livros iniciais inseridos com sucesso.');
    }

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Falha ao inicializar banco de dados ou servidor:', error);
  }
};

iniciarServidor();
