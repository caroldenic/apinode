const service = require('../services/contato.service');

class ContatoController {

  async criar(req, res, next) {
    try {
      const contato = await service.criar(req.body);
      res.status(201).json(contato);
    } catch (erro) {
      next(erro);
    }
  }

  async listar(req, res, next) {
    try {
      const contatos = await service.listar();
      res.json(contatos);
    } catch (erro) {
      next(erro);
    }
  }

  async buscarPorId(req, res, next) {
    try {
      const contato = await service.buscarPorId(req.params.id);
      res.json(contato);
    } catch (erro) {
      next(erro);
    }
  }

  async atualizar(req, res, next) {
    try {
      const contato = await service.atualizar(req.params.id, req.body);
      res.json(contato);
    } catch (erro) {
      next(erro);
    }
  }

  async desativar(req, res, next) {
    try {
      const contato = await service.desativar(req.params.id);
      res.json(contato);
    } catch (erro) {
      next(erro);
    }
  }

  async ativar(req, res, next) {
    try {
      const contato = await service.ativar(req.params.id);
      res.json(contato);
    } catch (erro) {
      next(erro);
    }
  }

  async deletar(req, res, next) {
    try {
      await service.deletar(req.params.id);
      res.status(204).send();
    } catch (erro) {
      next(erro);
    }
  }
}

module.exports = new ContatoController();