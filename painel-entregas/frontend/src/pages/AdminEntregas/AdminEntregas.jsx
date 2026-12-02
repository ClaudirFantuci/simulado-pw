import React, { useEffect, useState } from 'react';
import { Card } from 'primereact/card';
import { Message } from 'primereact/message';
import AppMenu from '../../components/AppMenu/AppMenu';
import TabelaEntregas from '../../components/TabelaEntregas/TabelaEntregas';
import EntregaService from '../../services/EntregaService';
import '../Entregas/Entregas.css';

const entregaService = new EntregaService();

const AdminEntregas = () => {
  const [entregas, setEntregas] = useState([]);
  const [erro, setErro] = useState('');

  useEffect(() => {
    entregaService
      .listarTodas()
      .then((resposta) => setEntregas(resposta.data))
      .catch(() => setErro('Acesso negado: este recurso exige o perfil ADMIN.'));
  }, []);

  return (
    <div className="pagina-entregas">
      <AppMenu />
      <div className="conteudo-entregas">
        <Card title="Todas as entregas (visão administrativa)">
          {erro && <Message severity="error" text={erro} className="w-full" style={{ marginBottom: 16 }} />}
          <TabelaEntregas entregas={entregas} mostrarUsuario />
        </Card>
      </div>
    </div>
  );
};

export default AdminEntregas;
