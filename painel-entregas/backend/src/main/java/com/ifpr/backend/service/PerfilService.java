package com.ifpr.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ifpr.backend.model.Perfil;
import com.ifpr.backend.repository.PerfilRepository;

@Service
public class PerfilService {

    @Autowired
    private PerfilRepository repository;

    public List<Perfil> listarTodos() {
        return repository.findAll();
    }

    public Perfil inserir(Perfil perfil) {
        return repository.save(perfil);
    }
}
