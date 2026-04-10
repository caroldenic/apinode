const service = require('../src/services/contato.service');

describe('Contato Service', () => {

  it('deve lançar erro se menor de idade', async () => {
    await expect(service.criar({
      nome: 'Teste',
      dataNascimento: '2010-01-01',
      sexo: 'M'
    })).rejects.toThrow('Contato deve ser maior de idade');
  });

  it('deve lançar erro se data futura', async () => {
    await expect(service.criar({
      nome: 'Teste',
      dataNascimento: '2999-01-01',
      sexo: 'M'
    })).rejects.toThrow('Data de nascimento não pode ser futura');
  });

});