package com.carebridge.dto;

import com.carebridge.enums.EstadoCita;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;


public record CitaDTO(

                Long id,
                LocalDate fecha,
                LocalTime hora,
                Long pacienteId,
                Long medicoId,
                String nombreMedico,
                String motivo,
                EstadoCita estado,

                String diagnostico,
                String receta,
                String notas,

                BigDecimal costoConsulta,
                Integer coberturaPorcentaje,
                String estadoSeguroAlMomento

) {
}
