const repository = require('../repositories/contato.repository');
const { calcularIdade } = require('../utils/idade.util');

class ContatoService {

validar(dados) {
  const dataNascimento = new Date(dados.dataNascimento);
  const hoje = new Date();

  if (dataNascimento > hoje) {
    throw new Error('Data de nascimento não pode ser futura');
  }

  const idade = calcularIdade(dataNascimento);

  if (idade < 0) {
    throw new Error('Idade inválida');
  }
  
  if (idade < 18) {
    throw new Error('Contato deve ser maior de idade');
  }
}

  async criar(dados) {
    this.validar(dados);
    return await repository.criar(dados);
  }

  async listar() {
    const contatos = await repository.listarAtivos();

    return contatos.map(c => ({
      ...c.toObject(),
      idade: calcularIdade(c.dataNascimento)
    }));
  }

  async buscarPorId(id) {
    const contato = await repository.buscarPorId(id);

    if (!contato || !contato.ativo) {
      throw new Error('Contato não encontrado');
    }

    return {
      ...contato.toObject(),
      idade: calcularIdade(contato.dataNascimento)
    };
  }

  async atualizar(id, dados) {
    this.validar(dados);
    return await repository.atualizar(id, dados);
  }

  async desativar(id) {
    return await repository.atualizar(id, { ativo: false });
  }

  async ativar(id) {
    return await repository.atualizar(id, { ativo: true });
  }

  async deletar(id) {
    return await repository.deletar(id);
  }
}

module.exports = new ContatoService();