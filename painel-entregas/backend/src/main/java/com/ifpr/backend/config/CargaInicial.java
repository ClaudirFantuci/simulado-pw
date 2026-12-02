package com.ifpr.backend.config;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.ifpr.backend.model.Entrega;
import com.ifpr.backend.model.Perfil;
import com.ifpr.backend.model.StatusEntrega;
import com.ifpr.backend.model.Usuario;
import com.ifpr.backend.model.UsuarioPerfil;
import com.ifpr.backend.repository.EntregaRepository;
import com.ifpr.backend.repository.PerfilRepository;
import com.ifpr.backend.repository.UsuarioRepository;

@Component
public class CargaInicial implements CommandLineRunner {

    @Autowired
    private PerfilRepository perfilRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private EntregaRepository entregaRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (usuarioRepository.count() > 0) {
            return;
        }

        Perfil admin = criarPerfil("ADMIN");
        Perfil atendente = criarPerfil("ATENDENTE");

        criarUsuario("Administrador do Painel", "admin@entregas.com", "admin123", admin);
        Usuario ana = criarUsuario("Ana Paula Atendente", "ana@entregas.com", "ana123", atendente);
        Usuario bruno = criarUsuario("Bruno Carlos Atendente", "bruno@entregas.com", "bruno123", atendente);

        criarEntrega(ana, "Caixa de livros", "Rua das Flores, 120 - Paranavaí", 4.5, 18.90, StatusEntrega.PENDENTE);
        criarEntrega(ana, "Notebook", "Av. Paraná, 2001 - Paranavaí", 2.3, 25.00, StatusEntrega.EM_ROTA);
        criarEntrega(ana, "Kit de ferramentas", "Rua Bahia, 77 - Nova Esperança", 7.8, 32.50, StatusEntrega.ENTREGUE);
        criarEntrega(bruno, "Medicamentos", "Rua Santos Dumont, 455 - Paranavaí", 0.8, 12.00, StatusEntrega.PENDENTE);
        criarEntrega(bruno, "Peças de moto", "Av. Distrito Federal, 980 - Paranavaí", 9.6, 40.00, StatusEntrega.EM_ROTA);
        criarEntrega(bruno, "Documentos do cartório", "Rua Getúlio Vargas, 15 - Alto Paraná", 0.3, 9.90, StatusEntrega.ENTREGUE);
    }

    private Perfil criarPerfil(String descricao) {
        Perfil perfil = new Perfil();
        perfil.setDescricao(descricao);
        return perfilRepository.save(perfil);
    }

    private Usuario criarUsuario(String nome, String email, String senha, Perfil perfil) {
        UsuarioPerfil usuarioPerfil = new UsuarioPerfil();
        usuarioPerfil.setPerfil(perfil);

        Usuario usuario = new Usuario();
        usuario.setNome(nome);
        usuario.setEmail(email);
        usuario.setSenha(passwordEncoder.encode(senha));
        usuario.setUsuarioPerfil(new ArrayList<>(List.of(usuarioPerfil)));
        return usuarioRepository.save(usuario);
    }

    private void criarEntrega(Usuario dono, String descricao, String destino, double peso, double valorFrete,
            StatusEntrega status) {
        Entrega entrega = new Entrega();
        entrega.setUsuario(dono);
        entrega.setDescricao(descricao);
        entrega.setDestino(destino);
        entrega.setPeso(peso);
        entrega.setValorFrete(valorFrete);
        entrega.setStatus(status);
        entrega.setDataCadastro(LocalDateTime.now());
        entregaRepository.save(entrega);
    }
}
