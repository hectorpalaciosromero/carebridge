package com.carebridge.controller;

import com.carebridge.Medicamento;
import com.carebridge.dto.MedicamentoDTO;
import com.carebridge.dto.OptionDTO;
import com.carebridge.service.MedicamentoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;


@RestController
@RequestMapping("/api/medicamentos")
@Tag(name = "Medicamentos", description = "Catálogo farmacéutico - inventario, precios y presentaciones")
public class MedicamentoController {

    private final MedicamentoService service;

    public MedicamentoController(MedicamentoService service) {
        this.service = service;
    }


    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN','MEDICO')") 
    public List<MedicamentoDTO> getAll() {
        return service.findAll().stream().map(this::toDTO).toList();
    }


    @GetMapping(value = "/options", produces = MediaType.APPLICATION_JSON_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN','MEDICO')")
    public List<OptionDTO> options() {
        return service.findAll().stream()
                .map(m -> new OptionDTO(m.getId(), m.getNombre()))
                .toList();
    }


    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    @PreAuthorize("hasAnyRole('ADMIN','MEDICO')")
    public ResponseEntity<MedicamentoDTO> getById(@PathVariable Long id) {
        Medicamento m = service.findById(id); 
        return ResponseEntity.ok(toDTO(m));
    }


    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MedicamentoDTO> create(@RequestBody MedicamentoDTO dto) {
        Medicamento saved = service.create(dto);
        return ResponseEntity
                .created(URI.create("/api/medicamentos/" + saved.getId()))
                .body(toDTO(saved));
    }


    @PutMapping(value = "/{id}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MedicamentoDTO> update(@PathVariable Long id, @RequestBody MedicamentoDTO dto) {
        Medicamento updated = service.update(id, dto);
        return ResponseEntity.ok(toDTO(updated));
    }


    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private MedicamentoDTO toDTO(Medicamento m) {
        MedicamentoDTO dto = new MedicamentoDTO();
        dto.setId(m.getId());
        dto.setNombre(m.getNombre());
        dto.setDescripcion(m.getDescripcion());
        dto.setPrincipioActivo(m.getPrincipioActivo());
        dto.setConcentracion(m.getConcentracion());
        dto.setPresentacion(m.getPresentacion() != null ? m.getPresentacion().name() : null);
        dto.setLaboratorio(m.getLaboratorio());
        dto.setPrecioUnitario(m.getPrecioUnitario());
        dto.setStock(m.getStock());
        dto.setStockMinimo(m.getStockMinimo());
        dto.setRequiereReceta(m.getRequiereReceta());
        return dto;
    }


}