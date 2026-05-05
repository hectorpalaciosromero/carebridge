package com.carebridge.mapper;

import com.carebridge.Medico;
import com.carebridge.dto.MedicoResponseDTO;
import org.springframework.stereotype.Component;

@Component
public class MedicoMapper {

    public MedicoResponseDTO toResponseDTO(Medico m) {
        MedicoResponseDTO dto = new MedicoResponseDTO();
        dto.setId(m.getId());
        dto.setNombre(m.getNombre());
        dto.setApellido(m.getApellido());
        dto.setNumeroLicencia(m.getNumeroLicencia());
        dto.setTelefono(m.getTelefono());
        dto.setEmail(m.getEmail());
        dto.setEspecialidad(m.getEspecialidad());
        dto.setEstado(m.getEstado());
        dto.setDisponible(m.getDisponible());
        dto.setTarifaConsulta(m.getTarifaConsulta());
        dto.setUserId(m.getUserId());
        dto.setHorarios(m.getHorarios());
        return dto;
    }
}
