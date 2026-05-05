package com.carebridge.controller;

import com.carebridge.dto.ConsultarCoberturaRestResponse;
import com.carebridge.dto.ValidarSeguroRestResponse;
import com.carebridge.service.SeguroValidacionService;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(SeguroController.class)
class SeguroControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private SeguroValidacionService service;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("POST /api/seguro/validar — returns insurance status for valid request")
    void validarSeguro_returnsOk() throws Exception {
        when(service.validarSeguro("DNI", "12345678"))
                .thenReturn(new ValidarSeguroRestResponse(
                        "OK", "Póliza encontrada y vigente", "ACTIVA",
                        "RIMAC Seguros", "POL-5678-2026", "2026-10-17",
                        "Plan Premium Plus", "Asegurado DNI ****5678"));

        mockMvc.perform(post("/api/seguro/validar")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "tipoDocumento": "DNI",
                                  "numeroIdentificacion": "12345678"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.codigoRespuesta").value("OK"))
                .andExpect(jsonPath("$.estadoPoliza").value("ACTIVA"))
                .andExpect(jsonPath("$.aseguradora").value("RIMAC Seguros"))
                .andExpect(jsonPath("$.numeroPoliza").value("POL-5678-2026"));
    }

    @Test
    @DisplayName("POST /api/seguro/cobertura — returns coverage percentage")
    void consultarCobertura_returnsOk() throws Exception {
        when(service.consultarCobertura("POL-5678-2026", "CON-001"))
                .thenReturn(new ConsultarCoberturaRestResponse(
                        "OK", "Cobertura aplicable", 80,
                        new BigDecimal("500.00"), false,
                        "Consulta médica general"));

        mockMvc.perform(post("/api/seguro/cobertura")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "numeroPoliza": "POL-5678-2026",
                                  "codigoProcedimiento": "CON-001"
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.porcentajeCobertura").value(80))
                .andExpect(jsonPath("$.montoMaximo").value(500.00))
                .andExpect(jsonPath("$.requiereAutorizacion").value(false));
    }

    @Test
    @DisplayName("GET /api/seguro/health — returns operational status")
    void healthCheck() throws Exception {
        mockMvc.perform(get("/api/seguro/health"))
                .andExpect(status().isOk())
                .andExpect(content().string("Integration Gateway ACL - operativo"));
    }
}
