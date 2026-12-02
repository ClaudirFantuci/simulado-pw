import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { fazerLogin } from '../../services/AutenticacaoService';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const realizarLogin = async (event) => {
    event.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      await fazerLogin({ email, senha });
      navigate('/entregas');
    } catch (erroLogin) {
      setErro(erroLogin.message);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="pagina-autenticacao">
      <Card title="Painel de Entregas" subTitle="Acesso do atendente" className="cartao-autenticacao">
        <form onSubmit={realizarLogin} className="formulario-autenticacao">
          <span className="p-float-label">
            <InputText id="login-email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full" />
            <label htmlFor="login-email">Email</label>
          </span>

          <span className="p-float-label">
            <Password
              id="login-senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              feedback={false}
              toggleMask
              className="w-full"
              inputClassName="w-full"
            />
            <label htmlFor="login-senha">Senha</label>
          </span>

          {erro && <Message severity="error" text={erro} />}

          <Button type="submit" label="Entrar" icon="pi pi-sign-in" loading={carregando} className="w-full" />
        </form>
      </Card>
    </div>
  );
};

export default Login;
