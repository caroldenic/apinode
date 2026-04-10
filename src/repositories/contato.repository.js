const Contato = require('../models/contato.model');

class ContatoRepository {
  async criar(dados) {
    return await Contato.create(dados);
  }

  async listarAtivos() {
    return await Contato.find({ ativo: true });
  }

  async buscarPorId(id) {
    return await Contato.findById(id);
  }

  async atualizar(id, dados) {
    return await Contato.findByIdAndUpdate(id, dados, { new: true });
  }

  async deletar(id) {
    return await Contato.findByIdAndDelete(id);
  }
}

module.exports = new ContatoRepository();