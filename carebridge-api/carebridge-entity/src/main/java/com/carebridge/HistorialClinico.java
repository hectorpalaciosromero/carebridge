package com.carebridge;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalDateTime;


/**
 * Documento médico-legal (Append-Only).
 * 
 * Restricciones de auditoría (HIPAA / MINSA):
 * - Entidad estrictamente inmutable.
 * - Correcciones permitidas únicamente vía Addendums.
 */
@Entity
@Table(name = "historial_clinico")
public class HistorialClinico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Column(name = "paciente_id", nullable = false)
    private Long pacienteId;

    @NotNull
    @Column(name = "medico_id", nullable = false)
    private Long medicoId;

    @Column(name = "cita_id")
    private Long citaId;

    @NotNull
    @Column(nullable = false)
    private LocalDate fechaRegistro;

    @Column(length = 10)
    private String diagnosticoCIE10;

    @Column(length = 500)
    private String diagnosticoDescripcion;

    @Column(length = 1000)
    private String tratamiento;

    @Column(length = 1000)
    private String recetaMedica;

    @Column(length = 10)
    private String presionArterial;

    private Double temperatura;
    private Double peso;
    private Double talla;
    private Integer frecuenciaCardiaca;
    private Integer saturacionOxigeno;

    @Column(length = 2000)
    private String observaciones;

    private LocalDate proximaCitaSugerida;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        if (this.fechaRegistro == null) {
            this.fechaRegistro = LocalDate.now();
        }
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }


    public HistorialClinico() {}


    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getPacienteId() { return pacienteId; }
    public void setPacienteId(Long pacienteId) { this.pacienteId = pacienteId; }

    public Long getMedicoId() { return medicoId; }
    public void setMedicoId(Long medicoId) { this.medicoId = medicoId; }

    public Long getCitaId() { return citaId; }
    public void setCitaId(Long citaId) { this.citaId = citaId; }

    public LocalDate getFechaRegistro() { return fechaRegistro; }
    public void setFechaRegistro(LocalDate fechaRegistro) { this.fechaRegistro = fechaRegistro; }

    public String getDiagnosticoCIE10() { return diagnosticoCIE10; }
    public void setDiagnosticoCIE10(String diagnosticoCIE10) { this.diagnosticoCIE10 = diagnosticoCIE10; }

    public String getDiagnosticoDescripcion() { return diagnosticoDescripcion; }
    public void setDiagnosticoDescripcion(String diagnosticoDescripcion) { this.diagnosticoDescripcion = diagnosticoDescripcion; }

    public String getTratamiento() { return tratamiento; }
    public void setTratamiento(String tratamiento) { this.tratamiento = tratamiento; }

    public String getRecetaMedica() { return recetaMedica; }
    public void setRecetaMedica(String recetaMedica) { this.recetaMedica = recetaMedica; }

    public String getPresionArterial() { return presionArterial; }
    public void setPresionArterial(String presionArterial) { this.presionArterial = presionArterial; }

    public Double getTemperatura() { return temperatura; }
    public void setTemperatura(Double temperatura) { this.temperatura = temperatura; }

    public Double getPeso() { return peso; }
    public void setPeso(Double peso) { this.peso = peso; }

    public Double getTalla() { return talla; }
    public void setTalla(Double talla) { this.talla = talla; }

    public Integer getFrecuenciaCardiaca() { return frecuenciaCardiaca; }
    public void setFrecuenciaCardiaca(Integer frecuenciaCardiaca) { this.frecuenciaCardiaca = frecuenciaCardiaca; }

    public Integer getSaturacionOxigeno() { return saturacionOxigeno; }
    public void setSaturacionOxigeno(Integer saturacionOxigeno) { this.saturacionOxigeno = saturacionOxigeno; }

    public String getObservaciones() { return observaciones; }
    public void setObservaciones(String observaciones) { this.observaciones = observaciones; }

    public LocalDate getProximaCitaSugerida() { return proximaCitaSugerida; }
    public void setProximaCitaSugerida(LocalDate proximaCitaSugerida) { this.proximaCitaSugerida = proximaCitaSugerida; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
