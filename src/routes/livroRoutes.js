import { Router } from 'express';
import LivroController from '../controllers/LivroController.js';

const router = Router();

router.get('/', LivroController.listarTodos);
router.get('/:id', LivroController.buscarPorId);
router.post('/', LivroController.criar);
router.put('/:id', LivroController.atualizar);
router.delete('/:id', LivroController.excluir);

export default router;
