package com.ifpr.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ifpr.backend.model.Entrega;
import com.ifpr.backend.model.Usuario;

public interface EntregaRepository extends JpaRepository<Entrega, Long> {

    List<Entrega> findByUsuarioOrderByIdDesc(Usuario usuario);

    List<Entrega> findAllByOrderByIdDesc();
}
