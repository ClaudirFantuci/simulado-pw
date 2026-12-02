import api from '../configs/axiosConfig';

const CHAVE_USUARIO = 'usuario';

export const fazerLogin = async ({ email, senha }) => {
  try {
    const resposta = await api.post('/autenticacao/login', { email, senha });
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify(resposta.data));
    return resposta.data;
  } catch (erro) {
    throw new Error('Email ou senha inválidos.');
  }
};

export const sairDaConta = async () => {
  await api.post('/autenticacao/logout').catch(() => null);
  localStorage.removeItem(CHAVE_USUARIO);
};

export const estaAutenticado = () => Boolean(localStorage.getItem(CHAVE_USUARIO));

export const obterUsuarioAtual = () => JSON.parse(localStorage.getItem(CHAVE_USUARIO) || 'null');
