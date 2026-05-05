package com.carebridge.service;

import com.carebridge.client.SeguroSoapClient;
import com.carebridge.dto.ConsultarCoberturaRestResponse;
import com.carebridge.dto.ValidarSeguroRestResponse;
import com.carebridge.seguro.schema.ConsultarCoberturaResponse;
import com.carebridge.seguro.schema.ValidarSeguroResponse;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SeguroValidacionServiceTest {

    @Mock
    private SeguroSoapClient soapClient;

    @InjectMocks
    private SeguroValidacionService service;


    @Nested
    @DisplayName("validarSeguro")
    class ValidarSeguroTests {

        @Test
        @DisplayName("should map SOAP response to REST DTO when insurer returns OK")
        void mapsActiveInsurance() {
            ValidarSeguroResponse soap = new ValidarSeguroResponse();
            soap.setCodigoRespuesta("OK");
            soap.setMensaje("Póliza encontrada y vigente");
            soap.setEstadoPoliza("ACTIVA");
            soap.setAseguradora("RIMAC Seguros");
            soap.setNumeroPoliza("POL-5678-2026");
            soap.setFechaVencimiento("2026-10-17");
            soap.setPlanCobertura("Plan Premium Plus");
            soap.setNombreAsegurado("Asegurado DNI ****5678");

            when(soapClient.validarSeguro("DNI", "12345678")).thenReturn(soap);

            ValidarSeguroRestResponse result = service.validarSeguro("DNI", "12345678");

            assertThat(result.codigoRespuesta()).isEqualTo("OK");
            assertThat(result.estadoPoliza()).isEqualTo("ACTIVA");
            assertThat(result.aseguradora()).isEqualTo("RIMAC Seguros");
            assertThat(result.numeroPoliza()).isEqualTo("POL-5678-2026");
            assertThat(result.planCobertura()).isEqualTo("Plan Premium Plus");

            verify(soapClient, times(1)).validarSeguro("DNI", "12345678");
        }

        @Test
        @DisplayName("should return PENDIENTE_VERIFICACION on SOAP failure (fallback)")
        void fallbackOnSoapFailure() {
            ValidarSeguroRestResponse fallback = service.validarSeguroFallback(
                    "DNI", "12345678", new RuntimeException("Connection refused"));

            assertThat(fallback.codigoRespuesta()).isEqualTo("SERVICE_UNAVAILABLE");
            assertThat(fallback.estadoPoliza()).isEqualTo("PENDIENTE_VERIFICACION");
            assertThat(fallback.mensaje()).contains("no está disponible");
        }

        @Test
        @DisplayName("fallback should handle null/short document numbers gracefully")
        void fallbackHandlesNullId() {
            ValidarSeguroRestResponse result = service.validarSeguroFallback(
                    "DNI", null, new RuntimeException("timeout"));

            assertThat(result.codigoRespuesta()).isEqualTo("SERVICE_UNAVAILABLE");
            assertThat(result.estadoPoliza()).isEqualTo("PENDIENTE_VERIFICACION");
        }

        @Test
        @DisplayName("fallback should handle short document numbers without IndexOutOfBounds")
        void fallbackHandlesShortId() {
            ValidarSeguroRestResponse result = service.validarSeguroFallback(
                    "DNI", "12", new RuntimeException("timeout"));

            assertThat(result.codigoRespuesta()).isEqualTo("SERVICE_UNAVAILABLE");
        }
    }


    @Nested
    @DisplayName("consultarCobertura")
    class ConsultarCoberturaTests {

        @Test
        @DisplayName("should map coverage response with correct percentage and amount")
        void mapsCoverageResponse() {
            ConsultarCoberturaResponse soap = new ConsultarCoberturaResponse();
            soap.setCodigoRespuesta("OK");
            soap.setMensaje("Cobertura aplicable");
            soap.setPorcentajeCobertura(80);
            soap.setMontoMaximo(new BigDecimal("500.00"));
            soap.setRequiereAutorizacion(false);
            soap.setProcedimientoDescripcion("Consulta médica general");

            when(soapClient.consultarCobertura("POL-5678-2026", "CON-001")).thenReturn(soap);

            ConsultarCoberturaRestResponse result =
                    service.consultarCobertura("POL-5678-2026", "CON-001");

            assertThat(result.codigoRespuesta()).isEqualTo("OK");
            assertThat(result.porcentajeCobertura()).isEqualTo(80);
            assertThat(result.montoMaximo()).isEqualByComparingTo(new BigDecimal("500.00"));
            assertThat(result.requiereAutorizacion()).isFalse();
        }

        @Test
        @DisplayName("should return 0% coverage on SOAP failure (fallback)")
        void fallbackReturnsZeroCoverage() {
            ConsultarCoberturaRestResponse fallback = service.consultarCoberturaFallback(
                    "POL-5678-2026", "CON-001", new RuntimeException("CB open"));

            assertThat(fallback.codigoRespuesta()).isEqualTo("SERVICE_UNAVAILABLE");
            assertThat(fallback.porcentajeCobertura()).isZero();
            assertThat(fallback.montoMaximo()).isEqualByComparingTo(BigDecimal.ZERO);
            assertThat(fallback.requiereAutorizacion()).isFalse();
            assertThat(fallback.procedimientoDescripcion()).contains("CON-001");
        }

        @Test
        @DisplayName("fallback should handle null policy number")
        void fallbackHandlesNullPolicy() {
            ConsultarCoberturaRestResponse result = service.consultarCoberturaFallback(
                    null, "CIR-001", new RuntimeException("timeout"));

            assertThat(result.codigoRespuesta()).isEqualTo("SERVICE_UNAVAILABLE");
            assertThat(result.porcentajeCobertura()).isZero();
        }
    }
}
