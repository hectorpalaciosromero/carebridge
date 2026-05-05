package com.carebridge.dto;

import com.carebridge.enums.EstadoCita;

import jakarta.validation.constraints.NotNull;

public record CitaEstadoRequest(
        @NotNull EstadoCita estado) {
}
