const express = require('express');
const controller = require('../controllers/contato.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Contatos
 *   description: Gerenciamento de contatos
 */

/**
 * @swagger
 * /contatos:
 *   post:
 *     summary: Criar um novo contato
 *     tags: [Contatos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - dataNascimento
 *               - sexo
 *             properties:
 *               nome:
 *                 type: string
 *               dataNascimento:
 *                 type: string
 *                 format: date
 *               sexo:
 *                 type: string
 *                 enum: [M, F]
 *     responses:
 *       201:
 *         description: Contato criado com sucesso
 */
router.post('/', controller.criar);

/**
 * @swagger
 * /contatos:
 *   get:
 *     summary: Listar contatos ativos
 *     tags: [Contatos]
 *     responses:
 *       200:
 *         description: Lista de contatos
 */
router.get('/', controller.listar);

/**
 * @swagger
 * /contatos/{id}:
 *   get:
 *     summary: Buscar contato por ID
 *     tags: [Contatos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Contato encontrado
 */
router.get('/:id', controller.buscarPorId);

/**
 * @swagger
 * /contatos/{id}:
 *   put:
 *     summary: Atualizar contato
 *     tags: [Contatos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               dataNascimento:
 *                 type: string
 *               sexo:
 *                 type: string
 */
router.put('/:id', controller.atualizar);

/**
 * @swagger
 * /contatos/{id}/desativar:
 *   patch:
 *     summary: Desativar contato
 *     tags: [Contatos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Contato desativado com sucesso
 */
router.patch('/:id/desativar', controller.desativar);


/**
 * @swagger
 * /contatos/{id}/ativar:
 *   patch:
 *     summary: Ativar contato
 *     tags: [Contatos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Contato ativado com sucesso
 */
router.patch('/:id/ativar', controller.ativar);

/**
 * @swagger
 * /contatos/{id}:
 *   delete:
 *     summary: Excluir contato
 *     tags: [Contatos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 */
router.delete('/:id', controller.deletar);

module.exports = router;