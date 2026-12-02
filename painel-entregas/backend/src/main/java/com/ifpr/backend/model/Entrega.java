package com.ifpr.backend.model;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Entity
@Data
public class Entrega {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Descrição obrigatória")
    private String descricao;

    private String destino;

    private Double peso;

    private Double valorFrete;

    @Enumerated(EnumType.STRING)
    private StatusEntrega status;

    private LocalDateTime dataCadastro;

    @ManyToOne
    @JoinColumn(name = "id_usuario")
    @JsonIgnoreProperties({ "usuarioPerfil" })
    private Usuario usuario;
}
