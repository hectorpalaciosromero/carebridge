package com.carebridge.controller;

import com.carebridge.dto.ConsultarCoberturaRestRequest;
import com.carebridge.dto.ConsultarCoberturaRestResponse;
import com.carebridge.dto.ValidarSeguroRestRequest;
import com.carebridge.dto.ValidarSeguroRestResponse;
import com.carebridge.service.SeguroValidacionService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/seguro")
@Tag(name = "Seguro Integration", description = "Gateway ACL - REST ↔ SOAP para validación de seguros médicos")
public class SeguroController {

    private final SeguroValidacionService service;

    public SeguroController(SeguroValidacionService service) {
        this.service = service;
    }


    @PostMapping("/validar")
    @Operation(summary = "Validar seguro médico",
            description = "Verifica el estado del seguro de un paciente vía SOAP. " +
                    "Cache Redis 2h + Circuit Breaker + Retry.")
    public ResponseEntity<ValidarSeguroRestResponse> validarSeguro(
            @Valid @RequestBody ValidarSeguroRestRequest request) {

        ValidarSeguroRestResponse response = service.validarSeguro(
                request.tipoDocumento(),
                request.numeroIdentificacion()
        );
        return ResponseEntity.ok(response);
    }


    @PostMapping("/cobertura")
    @Operation(summary = "Consultar cobertura de procedimiento",
            description = "Consulta el % de cobertura y monto máximo para un procedimiento. " +
                    "Cache Redis 1h + Circuit Breaker + Retry.")
    public ResponseEntity<ConsultarCoberturaRestResponse> consultarCobertura(
            @Valid @RequestBody ConsultarCoberturaRestRequest request) {

        ConsultarCoberturaRestResponse response = service.consultarCobertura(
                request.numeroPoliza(),
                request.codigoProcedimiento()
        );
        return ResponseEntity.ok(response);
    }


    @GetMapping("/health")
    @Operation(summary = "Health check del gateway SOAP")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Integration Gateway ACL - operativo");
    }
}
