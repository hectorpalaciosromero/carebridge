package com.carebridge.dto;


import java.time.LocalTime;

import com.carebridge.enums.DiaSemana;

public record HorarioDTO(
    Long id,
    DiaSemana dia,
    LocalTime horaInicio,
    LocalTime horaFin
) {}