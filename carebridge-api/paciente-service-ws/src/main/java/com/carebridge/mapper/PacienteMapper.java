package com.carebridge.mapper;

import com.carebridge.Paciente;
import com.carebridge.dto.OptionDTO;
import com.carebridge.dto.PacienteDTO;
import com.carebridge.enums.EstadoSeguro;
import com.carebridge.enums.Genero;
import com.carebridge.enums.GrupoSanguineo;
import com.carebridge.enums.TipoDocumento;
import org.springframework.stereotype.Component;

import java.util.ArrayList;

@Component
public class PacienteMapper {

    public PacienteDTO toDTO(Paciente p) {
        PacienteDTO dto = new PacienteDTO();
        dto.setId(p.getId());
        dto.setNombre(p.getNombre());
        dto.setApellido(p.getApellido());
        dto.setTipoDocumento(p.getTipoDocumento() != null ? p.getTipoDocumento().name() : null);
        dto.setNumeroIdentificacion(p.getNumeroIdentificacion());
        dto.setFechaNacimiento(p.getFechaNacimiento());
        dto.setGenero(p.getGenero() != null ? p.getGenero().name() : null);
        dto.setGrupoSanguineo(p.getGrupoSanguineo() != null ? p.getGrupoSanguineo().name() : null);
        dto.setTelefono(p.getTelefono());
        dto.setEmail(p.getEmail());
        dto.setDireccion(p.getDireccion());
        dto.setContactoEmergenciaNombre(p.getContactoEmergenciaNombre());
        dto.setContactoEmergenciaTelefono(p.getContactoEmergenciaTelefono());
        dto.setEstadoSeguro(p.getEstadoSeguro() != null ? p.getEstadoSeguro().name() : null);
        dto.setAseguradora(p.getAseguradora());
        dto.setNumeroPoliza(p.getNumeroPoliza());
        dto.setFechaVencimientoPoliza(p.getFechaVencimientoPoliza());
        dto.setPlanCobertura(p.getPlanCobertura());
        dto.setUsuarioId(p.getUsuarioId());
        dto.setAlergias(new ArrayList<>());
        dto.setAlergiaIds(new ArrayList<>());
        return dto;
    }

    public Paciente toEntity(PacienteDTO dto, Paciente target) {
        target.setNombre(dto.getNombre());
        target.setApellido(dto.getApellido());
        if (dto.getTipoDocumento() != null) {
            target.setTipoDocumento(TipoDocumento.valueOf(dto.getTipoDocumento()));
        }
        target.setNumeroIdentificacion(dto.getNumeroIdentificacion());
        target.setFechaNacimiento(dto.getFechaNacimiento());
        if (dto.getGenero() != null) {
            target.setGenero(Genero.valueOf(dto.getGenero()));
        }
        if (dto.getGrupoSanguineo() != null) {
            target.setGrupoSanguineo(GrupoSanguineo.valueOf(dto.getGrupoSanguineo()));
        }
        target.setTelefono(dto.getTelefono());
        target.setEmail(dto.getEmail());
        target.setDireccion(dto.getDireccion());
        target.setContactoEmergenciaNombre(dto.getContactoEmergenciaNombre());
        target.setContactoEmergenciaTelefono(dto.getContactoEmergenciaTelefono());
        if (dto.getEstadoSeguro() != null) {
            target.setEstadoSeguro(EstadoSeguro.valueOf(dto.getEstadoSeguro()));
        }
        target.setAseguradora(dto.getAseguradora());
        target.setNumeroPoliza(dto.getNumeroPoliza());
        target.setFechaVencimientoPoliza(dto.getFechaVencimientoPoliza());
        target.setPlanCobertura(dto.getPlanCobertura());
        target.setUsuarioId(dto.getUsuarioId());
        return target;
    }
}
