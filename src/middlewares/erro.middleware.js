module.exports = (erro, req, res, next) => {
  res.status(400).json({
    mensagem: erro.message
  });
};