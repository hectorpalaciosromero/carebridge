package com.carebridge.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalTime;


public record CitaRequest(

                @NotNull LocalDate fecha,

                @NotNull LocalTime hora,

                @NotNull Long pacienteId,

                @NotNull Long medicoId,

                @NotBlank String motivo

) {
}
