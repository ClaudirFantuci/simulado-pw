import React from 'react';
import { Menubar } from 'primereact/menubar';
import { useNavigate } from 'react-router-dom';
import { obterUsuarioAtual, sairDaConta } from '../../services/AutenticacaoService';

const AppMenu = () => {
  const navigate = useNavigate();
  const usuario = obterUsuarioAtual();

  const itensMenu = [
    {
      label: 'Minhas entregas',
      icon: 'pi pi-truck',
      command: () => navigate('/entregas'),
    },
    {
      label: 'Todas as entregas (Admin)',
      icon: 'pi pi-shield',
      command: () => navigate('/admin/entregas'),
    },
    {
      label: 'Sair',
      icon: 'pi pi-sign-out',
      command: async () => {
        await sairDaConta();
        navigate('/login');
      },
    },
  ];

  const fim = <span className="usuario-menu">{usuario?.nome}</span>;

  return <Menubar model={itensMenu} end={fim} />;
};

export default AppMenu;
