package com.carebridge.client;

import com.carebridge.seguro.schema.ConsultarCoberturaRequest;
import com.carebridge.seguro.schema.ConsultarCoberturaResponse;
import com.carebridge.seguro.schema.ValidarSeguroRequest;
import com.carebridge.seguro.schema.ValidarSeguroResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.ws.client.core.WebServiceTemplate;

@Component
public class SeguroSoapClient {

    private static final Logger log = LoggerFactory.getLogger(SeguroSoapClient.class);

    private final WebServiceTemplate webServiceTemplate;

    public SeguroSoapClient(WebServiceTemplate webServiceTemplate) {
        this.webServiceTemplate = webServiceTemplate;
    }


    public ValidarSeguroResponse validarSeguro(String tipoDocumento, String numeroId) {
        log.info("[SOAP-CLIENT] -> Enviando ValidarSeguro | doc={} id={}",
                tipoDocumento, maskPii(numeroId));

        ValidarSeguroRequest request = new ValidarSeguroRequest();
        request.setTipoDocumento(tipoDocumento);
        request.setNumeroIdentificacion(numeroId);

        ValidarSeguroResponse response = (ValidarSeguroResponse) webServiceTemplate
                .marshalSendAndReceive(request);

        log.info("[SOAP-CLIENT] <- Respuesta ValidarSeguro | codigo={} estado={}",
                response.getCodigoRespuesta(), response.getEstadoPoliza());

        return response;
    }


    public ConsultarCoberturaResponse consultarCobertura(String numeroPoliza, String codigoProcedimiento) {
        log.info("[SOAP-CLIENT] -> Enviando ConsultarCobertura | poliza={} proc={}",
                maskPii(numeroPoliza), codigoProcedimiento);

        ConsultarCoberturaRequest request = new ConsultarCoberturaRequest();
        request.setNumeroPoliza(numeroPoliza);
        request.setCodigoProcedimiento(codigoProcedimiento);

        ConsultarCoberturaResponse response = (ConsultarCoberturaResponse) webServiceTemplate
                .marshalSendAndReceive(request);

        log.info("[SOAP-CLIENT] <- Respuesta ConsultarCobertura | codigo={} cobertura={}%",
                response.getCodigoRespuesta(), response.getPorcentajeCobertura());

        return response;
    }


    private String maskPii(String value) {
        if (value == null || value.length() < 4) return "****";
        return "****" + value.substring(value.length() - 4);
    }
}
