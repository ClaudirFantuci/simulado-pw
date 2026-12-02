import { useEffect, useRef, useState } from 'react';
import { obterUsuarioAtual } from '../services/AutenticacaoService';

const URL_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8081';

const useTempoReal = (aoReceberEvento) => {
  const [conectado, setConectado] = useState(false);
  const referenciaCallback = useRef(aoReceberEvento);

  useEffect(() => {
    referenciaCallback.current = aoReceberEvento;
  }, [aoReceberEvento]);

  useEffect(() => {
    const usuario = obterUsuarioAtual();
    if (!usuario?.token) {
      return undefined;
    }

    const fonte = new EventSource(`${URL_BASE}/entrega/stream?token=${usuario.token}`);
    fonte.addEventListener('conectado', () => setConectado(true));
    fonte.addEventListener('entrega-alterada', () => referenciaCallback.current());
    fonte.onerror = () => setConectado(false);

    return () => fonte.close();
  }, []);

  return conectado;
};

export default useTempoReal;
