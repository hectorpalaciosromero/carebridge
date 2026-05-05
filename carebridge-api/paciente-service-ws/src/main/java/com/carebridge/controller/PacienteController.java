package com.carebridge.controller;

import com.carebridge.dto.PacienteDTO;
import com.carebridge.mapper.PacienteMapper;
import com.carebridge.service.PacienteService;
import com.carebridge.Paciente;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/pacientes")
@Tag(name = "Pacientes", description = "Gestión de pacientes - perfil clínico, seguro médico y contacto de emergencia")
public class PacienteController {

    private final PacienteService pacienteService;
    private final PacienteMapper mapper;

    public PacienteController(PacienteService pacienteService, PacienteMapper mapper) {
        this.pacienteService = pacienteService;
        this.mapper = mapper;
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    @Operation(summary = "Listar todos los pacientes", description = "Retorna todos los pacientes con datos clínicos y de seguro")
    public List<PacienteDTO> getAll() {
        return pacienteService.findAll().stream().map(mapper::toDTO).toList();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PacienteDTO> getById(@PathVariable Long id) {
        return pacienteService.findById(id).map(mapper::toDTO).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/usuario/{usuarioId}")
    public ResponseEntity<PacienteDTO> getByUsuarioId(@PathVariable Long usuarioId) {
        return pacienteService.findByUsuarioId(usuarioId)
                .map(mapper::toDTO)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PacienteDTO> create(@RequestBody PacienteDTO dto) {
        Paciente saved = pacienteService.save(mapper.toEntity(dto, new Paciente()));
        return ResponseEntity.created(URI.create("/api/pacientes/" + saved.getId())).body(mapper.toDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PacienteDTO> update(@PathVariable Long id, @RequestBody PacienteDTO dto) {
        return pacienteService.findById(id).map(db -> {
            return ResponseEntity.ok(mapper.toDTO(pacienteService.save(mapper.toEntity(dto, db))));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!pacienteService.findById(id).isPresent()) return ResponseEntity.notFound().build();
        pacienteService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
