import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import StatusEntregaTag from '../StatusEntregaTag/StatusEntregaTag';
import { formatarMoeda, formatarPeso } from '../../utils/formatadores';

const TabelaEntregas = ({ entregas, mostrarUsuario = false, acoes }) => (
  <DataTable value={entregas} emptyMessage="Nenhuma entrega encontrada." stripedRows size="small">
    <Column field="id" header="#" style={{ width: '4rem' }} />
    <Column field="descricao" header="Descrição" />
    <Column field="destino" header="Destino" />
    <Column header="Peso" body={(linha) => formatarPeso(linha.peso)} />
    <Column header="Frete" body={(linha) => formatarMoeda(linha.valorFrete)} />
    <Column header="Status" body={(linha) => <StatusEntregaTag status={linha.status} />} />
    {mostrarUsuario && <Column header="Atendente" body={(linha) => linha.usuario?.nome} />}
    {acoes && <Column header="Ações" body={acoes} />}
  </DataTable>
);

export default TabelaEntregas;
