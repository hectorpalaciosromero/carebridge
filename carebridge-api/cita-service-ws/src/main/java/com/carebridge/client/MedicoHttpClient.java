package com.carebridge.client;

import org.springframework.web.service.annotation.GetExchange;
import org.springframework.web.service.annotation.HttpExchange;

import java.util.Map;

@HttpExchange
public interface MedicoHttpClient {

    @GetExchange("/api/medicos/{id}")
    Map<String, Object> obtenerMedicoPorId(@org.springframework.web.bind.annotation.PathVariable("id") Long id);
}
