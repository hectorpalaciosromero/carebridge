package com.carebridge.dto;

import com.carebridge.enums.Especialidad;
import com.carebridge.enums.EstadoDoctor;
import com.carebridge.HorarioAtencion;

import java.math.BigDecimal;
import java.util.List;

public class MedicoResponseDTO {
    private Long id;
    private String nombre;
    private String apellido;
    private String numeroLicencia;
    private String telefono;
    private String email;
    private Especialidad especialidad;
    private EstadoDoctor estado;
    private Boolean disponible;
    private BigDecimal tarifaConsulta;
    private Long userId;
    private List<HorarioAtencion> horarios;

    public MedicoResponseDTO() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getApellido() { return apellido; }
    public void setApellido(String apellido) { this.apellido = apellido; }
    public String getNumeroLicencia() { return numeroLicencia; }
    public void setNumeroLicencia(String numeroLicencia) { this.numeroLicencia = numeroLicencia; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Especialidad getEspecialidad() { return especialidad; }
    public void setEspecialidad(Especialidad especialidad) { this.especialidad = especialidad; }
    public EstadoDoctor getEstado() { return estado; }
    public void setEstado(EstadoDoctor estado) { this.estado = estado; }
    public Boolean getDisponible() { return disponible; }
    public void setDisponible(Boolean disponible) { this.disponible = disponible; }
    public BigDecimal getTarifaConsulta() { return tarifaConsulta; }
    public void setTarifaConsulta(BigDecimal tarifaConsulta) { this.tarifaConsulta = tarifaConsulta; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public List<HorarioAtencion> getHorarios() { return horarios; }
    public void setHorarios(List<HorarioAtencion> horarios) { this.horarios = horarios; }
}
