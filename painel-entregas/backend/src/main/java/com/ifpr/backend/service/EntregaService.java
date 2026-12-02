package com.ifpr.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ifpr.backend.model.Entrega;
import com.ifpr.backend.model.StatusEntrega;
import com.ifpr.backend.model.Usuario;
import com.ifpr.backend.repository.EntregaRepository;
import com.ifpr.backend.repository.UsuarioRepository;
import com.ifpr.backend.security.AuthUsuarioProvider;

@Service
public class EntregaService {

    @Autowired
    private EntregaRepository repository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private AuthUsuarioProvider authUsuarioProvider;

    @Autowired
    private EntregaEventosService eventos;

    public List<Entrega> listarMinhasEntregas() {
        return repository.findByUsuarioOrderByIdDesc(authUsuarioProvider.getUsuarioAutenticado());
    }

    public List<Entrega> listarTodas() {
        return repository.findAllByOrderByIdDesc();
    }

    public Entrega buscarPorId(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Entrega não encontrada"));
    }

    public Entrega inserir(Entrega entrega) {
        if (entrega.getUsuario() != null && entrega.getUsuario().getId() != null) {
            Usuario dono = usuarioRepository.findById(entrega.getUsuario().getId())
                    .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
            entrega.setUsuario(dono);
        } else {
            entrega.setUsuario(authUsuarioProvider.getUsuarioAutenticado());
        }
        if (entrega.getStatus() == null) {
            entrega.setStatus(StatusEntrega.PENDENTE);
        }
        entrega.setDataCadastro(LocalDateTime.now());
        Entrega salva = repository.save(entrega);
        eventos.notificar(salva.getUsuario().getId(), "inserida");
        return salva;
    }

    public Entrega alterar(Entrega entrega) {
        Entrega entregaDB = buscarPorId(entrega.getId());
        entregaDB.setDescricao(entrega.getDescricao());
        entregaDB.setDestino(entrega.getDestino());
        entregaDB.setPeso(entrega.getPeso());
        entregaDB.setValorFrete(entrega.getValorFrete());
        if (entrega.getStatus() != null) {
            entregaDB.setStatus(entrega.getStatus());
        }
        Entrega salva = repository.save(entregaDB);
        eventos.notificar(salva.getUsuario().getId(), "alterada");
        return salva;
    }

    public void remover(Long id) {
        Entrega entrega = buscarPorId(id);
        repository.delete(entrega);
        eventos.notificar(entrega.getUsuario().getId(), "removida");
    }
}
