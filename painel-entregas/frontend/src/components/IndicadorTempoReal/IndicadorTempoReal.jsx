import React from 'react';
import { Tag } from 'primereact/tag';

const IndicadorTempoReal = ({ conectado }) => (
  <Tag
    icon="pi pi-bolt"
    severity={conectado ? 'success' : 'warning'}
    value={conectado ? 'Tempo real: conectado' : 'Tempo real: desconectado'}
  />
);

export default IndicadorTempoReal;
