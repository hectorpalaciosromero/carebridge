package com.carebridge.service;

import com.carebridge.client.SeguroSoapClient;
import com.carebridge.dto.ConsultarCoberturaRestResponse;
import com.carebridge.dto.ValidarSeguroRestResponse;
import com.carebridge.seguro.schema.ConsultarCoberturaResponse;
import com.carebridge.seguro.schema.ValidarSeguroResponse;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

@Service
public class SeguroValidacionService {

        private static final Logger log = LoggerFactory.getLogger(SeguroValidacionService.class);

        private final SeguroSoapClient soapClient;

        public SeguroValidacionService(SeguroSoapClient soapClient) {
                this.soapClient = soapClient;
        }

        @Cacheable(value = "seguro-validacion", key = "#tipoDocumento + ':' + #numeroId")
        @CircuitBreaker(name = "seguroSoap", fallbackMethod = "validarSeguroFallback")
        @Retry(name = "seguroSoap")
        public ValidarSeguroRestResponse validarSeguro(String tipoDocumento, String numeroId) {
                log.info("[ACL] Validación de seguro (cache MISS, llamando SOAP)");

                ValidarSeguroResponse soap = soapClient.validarSeguro(tipoDocumento, numeroId);

                return new ValidarSeguroRestResponse(
                                soap.getCodigoRespuesta(),
                                soap.getMensaje(),
                                soap.getEstadoPoliza(),
                                soap.getAseguradora(),
                                soap.getNumeroPoliza(),
                                soap.getFechaVencimiento(),
                                soap.getPlanCobertura(),
                                soap.getNombreAsegurado());
        }

        public ValidarSeguroRestResponse validarSeguroFallback(
                        String tipoDocumento, String numeroId, Exception ex) {

                log.warn("[ACL-FALLBACK] SOAP unavailable - doc={} id=****{} - error={}: {}",
                                tipoDocumento,
                                numeroId != null && numeroId.length() >= 4
                                                ? numeroId.substring(numeroId.length() - 4)
                                                : "????",
                                ex.getClass().getSimpleName(),
                                ex.getMessage());

                return new ValidarSeguroRestResponse(
                                "SERVICE_UNAVAILABLE",
                                "El servicio de verificación de seguro no está disponible. " +
                                                "La cita se agendará con verificación pendiente.",
                                "PENDIENTE_VERIFICACION",
                                "",
                                "",
                                "",
                                "",
                                "");
        }

        @Cacheable(value = "seguro-cobertura", key = "#numeroPoliza + ':' + #codigoProcedimiento")
        @CircuitBreaker(name = "seguroSoap", fallbackMethod = "consultarCoberturaFallback")
        @Retry(name = "seguroSoap")
        public ConsultarCoberturaRestResponse consultarCobertura(
                        String numeroPoliza, String codigoProcedimiento) {

                log.info("[ACL] Consulta de cobertura (cache MISS, llamando SOAP)");

                ConsultarCoberturaResponse soap = soapClient.consultarCobertura(
                                numeroPoliza, codigoProcedimiento);

                return new ConsultarCoberturaRestResponse(
                                soap.getCodigoRespuesta(),
                                soap.getMensaje(),
                                soap.getPorcentajeCobertura(),
                                soap.getMontoMaximo(),
                                soap.isRequiereAutorizacion(),
                                soap.getProcedimientoDescripcion());
        }

        public ConsultarCoberturaRestResponse consultarCoberturaFallback(
                        String numeroPoliza, String codigoProcedimiento, Exception ex) {

                log.warn("[ACL-FALLBACK] Coverage check failed - poliza=****{} proc={} - error={}",
                                numeroPoliza != null && numeroPoliza.length() >= 4
                                                ? numeroPoliza.substring(numeroPoliza.length() - 4)
                                                : "????",
                                codigoProcedimiento,
                                ex.getClass().getSimpleName());

                return new ConsultarCoberturaRestResponse(
                                "SERVICE_UNAVAILABLE",
                                "No se pudo verificar la cobertura. Se aplicará tarifa completa temporalmente.",
                                0,
                                java.math.BigDecimal.ZERO,
                                false,
                                "Verificación pendiente: " + codigoProcedimiento);
        }
}
