package com.carebridge.dto;

import java.time.LocalDate;
import java.util.List;


public class PacienteDTO {
    private Long id;
    private String nombre;
    private String apellido;
    private String tipoDocumento;
    private String numeroIdentificacion;
    private LocalDate fechaNacimiento;
    private String genero;
    private String grupoSanguineo;
    private String telefono;
    private String email;
    private String direccion;
    private String contactoEmergenciaNombre;
    private String contactoEmergenciaTelefono;
    private String estadoSeguro;
    private String aseguradora;
    private String numeroPoliza;
    private LocalDate fechaVencimientoPoliza;
    private String planCobertura;
    private Long usuarioId;
    private List<OptionDTO> alergias;
    private List<Long> alergiaIds;



    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String n) { this.nombre = n; }

    public String getApellido() { return apellido; }
    public void setApellido(String a) { this.apellido = a; }

    public String getTipoDocumento() { return tipoDocumento; }
    public void setTipoDocumento(String tipoDocumento) { this.tipoDocumento = tipoDocumento; }

    public String getNumeroIdentificacion() { return numeroIdentificacion; }
    public void setNumeroIdentificacion(String ni) { this.numeroIdentificacion = ni; }

    public LocalDate getFechaNacimiento() { return fechaNacimiento; }
    public void setFechaNacimiento(LocalDate fn) { this.fechaNacimiento = fn; }

    public String getGenero() { return genero; }
    public void setGenero(String genero) { this.genero = genero; }

    public String getGrupoSanguineo() { return grupoSanguineo; }
    public void setGrupoSanguineo(String grupoSanguineo) { this.grupoSanguineo = grupoSanguineo; }

    public String getTelefono() { return telefono; }
    public void setTelefono(String t) { this.telefono = t; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getDireccion() { return direccion; }
    public void setDireccion(String d) { this.direccion = d; }

    public String getContactoEmergenciaNombre() { return contactoEmergenciaNombre; }
    public void setContactoEmergenciaNombre(String contactoEmergenciaNombre) { this.contactoEmergenciaNombre = contactoEmergenciaNombre; }

    public String getContactoEmergenciaTelefono() { return contactoEmergenciaTelefono; }
    public void setContactoEmergenciaTelefono(String contactoEmergenciaTelefono) { this.contactoEmergenciaTelefono = contactoEmergenciaTelefono; }

    public String getEstadoSeguro() { return estadoSeguro; }
    public void setEstadoSeguro(String estadoSeguro) { this.estadoSeguro = estadoSeguro; }

    public String getAseguradora() { return aseguradora; }
    public void setAseguradora(String aseguradora) { this.aseguradora = aseguradora; }

    public String getNumeroPoliza() { return numeroPoliza; }
    public void setNumeroPoliza(String numeroPoliza) { this.numeroPoliza = numeroPoliza; }

    public LocalDate getFechaVencimientoPoliza() { return fechaVencimientoPoliza; }
    public void setFechaVencimientoPoliza(LocalDate fechaVencimientoPoliza) { this.fechaVencimientoPoliza = fechaVencimientoPoliza; }

    public String getPlanCobertura() { return planCobertura; }
    public void setPlanCobertura(String planCobertura) { this.planCobertura = planCobertura; }

    public Long getUsuarioId() { return usuarioId; }
    public void setUsuarioId(Long uid) { this.usuarioId = uid; }

    public List<OptionDTO> getAlergias() { return alergias; }
    public void setAlergias(List<OptionDTO> al) { this.alergias = al; }

    public List<Long> getAlergiaIds() { return alergiaIds; }
    public void setAlergiaIds(List<Long> ids) { this.alergiaIds = ids; }
}