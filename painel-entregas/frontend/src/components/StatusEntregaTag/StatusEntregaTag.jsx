import React from 'react';
import { Tag } from 'primereact/tag';

const CONFIGURACAO = {
  PENDENTE: { severity: 'warning', texto: 'Pendente' },
  EM_ROTA: { severity: 'info', texto: 'Em rota' },
  ENTREGUE: { severity: 'success', texto: 'Entregue' },
};

const StatusEntregaTag = ({ status }) => {
  const config = CONFIGURACAO[status] || { severity: 'secondary', texto: status };
  return <Tag severity={config.severity} value={config.texto} />;
};

export default StatusEntregaTag;
