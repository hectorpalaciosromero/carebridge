package com.carebridge.dto;

import java.io.Serializable;

public record ValidarSeguroRestResponse(
                String codigoRespuesta,
                String mensaje,
                String estadoPoliza,
                String aseguradora,
                String numeroPoliza,
                String fechaVencimiento,
                String planCobertura,
                String nombreAsegurado) implements Serializable {
}
