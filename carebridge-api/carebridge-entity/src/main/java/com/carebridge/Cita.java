package com.carebridge;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.DecimalMin;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import com.carebridge.enums.EstadoCita;


/**
 * Aggregate root del ciclo de atención clínica.
 * 
 * Restricciones:
 * - Inmutables post-facturación.
 * - Requiere soft-delete (transición a CANCELADA) por auditoría de salud.
 */
@Entity
@Table(name = "citas", indexes = {
    @Index(name = "idx_cita_paciente", columnList = "paciente_id"),
    @Index(name = "idx_cita_medico", columnList = "medico_id")
})
public class Cita {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Column(nullable = false)
    private LocalDate fecha;

    @NotNull
    @Column(nullable = false)
    private LocalTime hora;

    @NotNull
    @Column(name = "paciente_id", nullable = false)
    private Long pacienteId;

    @NotNull
    @Column(name = "medico_id", nullable = false)
    private Long medicoId;

    @Enumerated(EnumType.STRING)
    @NotNull
    @Column(nullable = false)
    private EstadoCita estado = EstadoCita.PROGRAMADA;

    @Column(length = 500)
    private String motivo;

    @Column(length = 500)
    private String diagnostico;

    @Column(length = 1000)
    private String receta;

    @Column(length = 2000)
    private String notas;

    @DecimalMin(value = "0.0", inclusive = false)
    @Column(precision = 10, scale = 2)
    private BigDecimal tarifaAplicada;

    @Column(precision = 10, scale = 2)
    private BigDecimal costoConsulta;

    private Integer coberturaPorcentaje;

    // Snapshot del estado del seguro para auditoría en el momento de la cita
    @Column(length = 30)
    private String estadoSeguroAlMomento;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }



    public Cita() {}

    public Cita(LocalDate fecha,
                LocalTime hora,
                Long pacienteId,
                Long medicoId,
                String motivo,
                BigDecimal tarifaAplicada) {
        this.fecha = fecha;
        this.hora = hora;
        this.pacienteId = pacienteId;
        this.medicoId = medicoId;
        this.motivo = motivo;
        this.tarifaAplicada = tarifaAplicada;
        this.estado = EstadoCita.PROGRAMADA;
    }



    public Long getId() { return id; }

    public LocalDate getFecha() { return fecha; }
    public void setFecha(LocalDate fecha) { this.fecha = fecha; }

    public LocalTime getHora() { return hora; }
    public void setHora(LocalTime hora) { this.hora = hora; }

    public Long getPacienteId() { return pacienteId; }
    public void setPacienteId(Long pacienteId) { this.pacienteId = pacienteId; }

    public Long getMedicoId() { return medicoId; }
    public void setMedicoId(Long medicoId) { this.medicoId = medicoId; }

    public EstadoCita getEstado() { return estado; }
    public void setEstado(EstadoCita estado) { this.estado = estado; }

    public String getMotivo() { return motivo; }
    public void setMotivo(String motivo) { this.motivo = motivo; }

    public String getDiagnostico() { return diagnostico; }
    public void setDiagnostico(String diagnostico) { this.diagnostico = diagnostico; }

    public String getReceta() { return receta; }
    public void setReceta(String receta) { this.receta = receta; }

    public String getNotas() { return notas; }
    public void setNotas(String notas) { this.notas = notas; }

    public BigDecimal getTarifaAplicada() { return tarifaAplicada; }
    public void setTarifaAplicada(BigDecimal tarifaAplicada) { this.tarifaAplicada = tarifaAplicada; }

    public BigDecimal getCostoConsulta() { return costoConsulta; }
    public void setCostoConsulta(BigDecimal costoConsulta) { this.costoConsulta = costoConsulta; }

    public Integer getCoberturaPorcentaje() { return coberturaPorcentaje; }
    public void setCoberturaPorcentaje(Integer coberturaPorcentaje) { this.coberturaPorcentaje = coberturaPorcentaje; }

    public String getEstadoSeguroAlMomento() { return estadoSeguroAlMomento; }
    public void setEstadoSeguroAlMomento(String estadoSeguroAlMomento) { this.estadoSeguroAlMomento = estadoSeguroAlMomento; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
