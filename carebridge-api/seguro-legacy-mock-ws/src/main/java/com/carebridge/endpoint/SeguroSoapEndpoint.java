package com.carebridge.endpoint;

import com.carebridge.seguro.schema.ConsultarCoberturaRequest;
import com.carebridge.seguro.schema.ConsultarCoberturaResponse;
import com.carebridge.seguro.schema.ValidarSeguroRequest;
import com.carebridge.seguro.schema.ValidarSeguroResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ws.server.endpoint.annotation.Endpoint;
import org.springframework.ws.server.endpoint.annotation.PayloadRoot;
import org.springframework.ws.server.endpoint.annotation.RequestPayload;
import org.springframework.ws.server.endpoint.annotation.ResponsePayload;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@Endpoint
public class SeguroSoapEndpoint {

    private static final Logger log = LoggerFactory.getLogger(SeguroSoapEndpoint.class);
    private static final String NAMESPACE_URI = "http://carebridge.com/seguro";

    private static final Map<String, String[]> ASEGURADORAS = Map.of(
            "0", new String[]{"EPS Pacífico Seguros", "Plan Premium Plus"},
            "2", new String[]{"RIMAC Seguros", "Plan Empresarial Gold"},
            "4", new String[]{"Mapfre Seguros", "Plan Familiar Integral"},
            "6", new String[]{"La Positiva Seguros", "Plan Básico Salud"},
            "8", new String[]{"Sanitas Perú", "Plan VIP Ejecutivo"}
    );



    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "validarSeguroRequest")
    @ResponsePayload
    public ValidarSeguroResponse validarSeguro(@RequestPayload ValidarSeguroRequest request) {

        String dni = request.getNumeroIdentificacion();
        String tipoDoc = request.getTipoDocumento();

        log.info("[soap-mock] ValidarSeguro request received");
        log.info("[soap-mock] tipoDoc={}, numero={}", tipoDoc, maskDni(dni));


        simulateLatency();

        ValidarSeguroResponse response = new ValidarSeguroResponse();

        if (dni == null || dni.isBlank()) {
            response.setCodigoRespuesta("ERROR");
            response.setMensaje("Número de identificación es obligatorio");
            response.setEstadoPoliza("ERROR");
            response.setAseguradora("");
            response.setNumeroPoliza("");
            response.setFechaVencimiento("");
            response.setPlanCobertura("");
            response.setNombreAsegurado("");
            return response;
        }

        char lastDigit = dni.charAt(dni.length() - 1);

        if ("02468".indexOf(lastDigit) >= 0) {
            String[] aseguradoraData = ASEGURADORAS.getOrDefault(
                    String.valueOf(lastDigit), new String[]{"EPS Genérica", "Plan Básico"});

            response.setCodigoRespuesta("OK");
            response.setMensaje("Póliza encontrada y vigente");
            response.setEstadoPoliza("ACTIVA");
            response.setAseguradora(aseguradoraData[0]);
            response.setNumeroPoliza("POL-" + dni.substring(Math.max(0, dni.length() - 4)) + "-2026");
            response.setFechaVencimiento(LocalDate.now().plusMonths(6).toString());
            response.setPlanCobertura(aseguradoraData[1]);
            response.setNombreAsegurado("Asegurado DNI " + maskDni(dni));

            log.info("[soap-mock] ACTIVO - {} / {}", aseguradoraData[0], aseguradoraData[1]);

        } else if ("135".indexOf(lastDigit) >= 0) {
            response.setCodigoRespuesta("OK");
            response.setMensaje("Póliza encontrada pero vencida");
            response.setEstadoPoliza("VENCIDA");
            response.setAseguradora("RIMAC Seguros");
            response.setNumeroPoliza("POL-" + dni.substring(Math.max(0, dni.length() - 4)) + "-2024");
            response.setFechaVencimiento(LocalDate.now().minusMonths(3).toString());
            response.setPlanCobertura("Plan Básico (vencido)");
            response.setNombreAsegurado("Asegurado DNI " + maskDni(dni));

            log.info("[soap-mock] VENCIDO - RIMAC Seguros");

        } else {
            response.setCodigoRespuesta("NOT_FOUND");
            response.setMensaje("No se encontró póliza activa para el documento proporcionado");
            response.setEstadoPoliza("NO_ENCONTRADO");
            response.setAseguradora("");
            response.setNumeroPoliza("");
            response.setFechaVencimiento("");
            response.setPlanCobertura("");
            response.setNombreAsegurado("");

            log.info("[soap-mock] NOT_FOUND - no policy registered");
        }

        return response;
    }



    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "consultarCoberturaRequest")
    @ResponsePayload
    public ConsultarCoberturaResponse consultarCobertura(@RequestPayload ConsultarCoberturaRequest request) {

        String poliza = request.getNumeroPoliza();
        String procedimiento = request.getCodigoProcedimiento();

        log.info("[soap-mock] ConsultarCobertura request received");
        log.info("[soap-mock] poliza={}, procedimiento={}", poliza, procedimiento);

        simulateLatency();

        ConsultarCoberturaResponse response = new ConsultarCoberturaResponse();


        if (procedimiento != null && procedimiento.startsWith("CON")) {
            response.setCodigoRespuesta("OK");
            response.setMensaje("Cobertura aplicable");
            response.setPorcentajeCobertura(80);
            response.setMontoMaximo(new BigDecimal("500.00"));
            response.setRequiereAutorizacion(false);
            response.setProcedimientoDescripcion("Consulta médica general");
        } else if (procedimiento != null && procedimiento.startsWith("CIR")) {
            response.setCodigoRespuesta("OK");
            response.setMensaje("Cobertura sujeta a autorización previa");
            response.setPorcentajeCobertura(60);
            response.setMontoMaximo(new BigDecimal("15000.00"));
            response.setRequiereAutorizacion(true);
            response.setProcedimientoDescripcion("Procedimiento quirúrgico");
        } else if (procedimiento != null && procedimiento.startsWith("LAB")) {
            response.setCodigoRespuesta("OK");
            response.setMensaje("Cobertura aplicable");
            response.setPorcentajeCobertura(70);
            response.setMontoMaximo(new BigDecimal("200.00"));
            response.setRequiereAutorizacion(false);
            response.setProcedimientoDescripcion("Exámenes de laboratorio");
        } else {
            response.setCodigoRespuesta("NOT_COVERED");
            response.setMensaje("Procedimiento no incluido en el plan de cobertura");
            response.setPorcentajeCobertura(0);
            response.setMontoMaximo(BigDecimal.ZERO);
            response.setRequiereAutorizacion(false);
            response.setProcedimientoDescripcion("Procedimiento: " + procedimiento);
        }

        log.info("[soap-mock] cobertura={}%, autorizacion={}",
                response.getPorcentajeCobertura(), response.isRequiereAutorizacion());

        return response;
    }



    private void simulateLatency() {
        try {
            int chance = ThreadLocalRandom.current().nextInt(100);
            if (chance < 10) {
                log.warn("[soap-mock] Simulating extreme latency (8s) - CB should trip");
                Thread.sleep(8000);
            } else {
                int delay = ThreadLocalRandom.current().nextInt(1000, 3000);
                log.info("[soap-mock] Simulating legacy latency: {}ms", delay);
                Thread.sleep(delay);
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    private String maskDni(String dni) {
        if (dni == null || dni.length() < 4) return "****";
        return "****" + dni.substring(dni.length() - 4);
    }
}
