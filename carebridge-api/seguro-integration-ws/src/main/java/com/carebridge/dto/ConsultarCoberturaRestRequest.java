package com.carebridge.dto;

import jakarta.validation.constraints.NotBlank;


public record ConsultarCoberturaRestRequest(
        @NotBlank(message = "El número de póliza es requerido")
        String numeroPoliza,

        @NotBlank(message = "El código de procedimiento es requerido")
        String codigoProcedimiento
) {}
