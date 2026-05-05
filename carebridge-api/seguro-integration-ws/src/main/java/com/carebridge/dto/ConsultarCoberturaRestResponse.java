package com.carebridge.dto;

import java.io.Serializable;
import java.math.BigDecimal;

public record ConsultarCoberturaRestResponse(
        String codigoRespuesta,
        String mensaje,
        int porcentajeCobertura,
        BigDecimal montoMaximo,
        boolean requiereAutorizacion,
        String procedimientoDescripcion
) implements Serializable {}
