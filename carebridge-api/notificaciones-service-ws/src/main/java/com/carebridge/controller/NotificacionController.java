package com.carebridge.controller;

import com.carebridge.dto.NotificacionRequest;
import com.carebridge.service.NotificacionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/notificaciones")
@Tag(name = "Notificaciones", description = "Notificaciones — RabbitMQ consumer + manual trigger")
public class NotificacionController {

    private final NotificacionService service;

    public NotificacionController(NotificacionService service) {
        this.service = service;
    }

    @PostMapping("/enviar")
    @Operation(summary = "Send manual notification",
            description = "Triggers a notification manually. Automated notifications are handled via RabbitMQ events.")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> enviar(@RequestBody NotificacionRequest request) {
        service.procesarNotificacion(request.getDestinatario(), request.getMensaje(), request.getTipo());
        return ResponseEntity.ok("Proceso de notificacion iniciado correctamente");
    }
}