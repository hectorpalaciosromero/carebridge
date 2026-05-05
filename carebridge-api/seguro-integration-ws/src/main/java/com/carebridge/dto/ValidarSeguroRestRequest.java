package com.carebridge.dto;

import jakarta.validation.constraints.NotBlank;


public record ValidarSeguroRestRequest(
        @NotBlank(message = "El tipo de documento es requerido")
        String tipoDocumento,

        @NotBlank(message = "El número de identificación es requerido")
        String numeroIdentificacion
) {}
