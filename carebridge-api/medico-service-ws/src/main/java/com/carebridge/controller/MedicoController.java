package com.carebridge.controller;

import com.carebridge.Medico;
import com.carebridge.dto.MedicoDTO;
import com.carebridge.dto.MedicoResponseDTO;
import com.carebridge.mapper.MedicoMapper;
import com.carebridge.service.MedicoService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/medicos")
@Tag(name = "Médicos", description = "Gestión de médicos - registro, horarios de atención y especialidades")
public class MedicoController {

    private static final Logger log = LoggerFactory.getLogger(MedicoController.class);
    private final MedicoService medicoService;
    private final MedicoMapper mapper;

    public MedicoController(MedicoService medicoService, MedicoMapper mapper) {
        this.medicoService = medicoService;
        this.mapper = mapper;
    }


    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public List<MedicoResponseDTO> getAllMedicos() {
        return medicoService.findAll().stream().map(mapper::toResponseDTO).collect(Collectors.toList());
    }


    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<MedicoResponseDTO> getMedicoById(@PathVariable Long id) {
        return medicoService.findById(id)
                .map(mapper::toResponseDTO)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }


    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createMedico(@RequestBody MedicoDTO dto) {
        try {
            Medico nuevo = medicoService.registrarMedico(dto);
            return ResponseEntity.ok(nuevo);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        } catch (Exception ex) {
            log.error("[medico-service] Error al crear médico: {}", ex.getMessage(), ex);
            return ResponseEntity.internalServerError().body("Error interno al crear médico.");
        }
    }


    @PutMapping(value = "/{id}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateMedico(@PathVariable Long id, @RequestBody MedicoDTO dto) {

        if (!medicoService.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        try {

            Medico actualizado = medicoService.actualizarMedico(id, dto);
            return ResponseEntity.ok(actualizado);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        } catch (Exception ex) {
            log.error("[medico-service] Error al actualizar médico id={}: {}", id, ex.getMessage(), ex);
            return ResponseEntity.internalServerError().body("Error interno al actualizar médico.");
        }
    }


    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteMedico(@PathVariable Long id) {
        if (!medicoService.existsById(id))
            return ResponseEntity.notFound().build();
        medicoService.deleteById(id);
        return ResponseEntity.ok().build();
    }


    @GetMapping(value = "/exists-licencia", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Boolean> existsLicencia(
            @RequestParam("numero") String numero,
            @RequestParam(value = "id", required = false) Long id) {

        if (numero == null) return ResponseEntity.ok(false);

        boolean exists = (id == null)
                ? medicoService.existsByNumeroLicencia(numero)
                : medicoService.existsByNumeroLicenciaAndIdNot(numero, id);

        return ResponseEntity.ok(exists);
    }
}