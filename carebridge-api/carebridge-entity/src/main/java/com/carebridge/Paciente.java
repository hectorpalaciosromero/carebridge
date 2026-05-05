package com.carebridge;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.carebridge.enums.EstadoSeguro;
import com.carebridge.enums.Genero;
import com.carebridge.enums.GrupoSanguineo;
import com.carebridge.enums.TipoDocumento;


/**
 * Master Data (Catálogo de Pacientes).
 * 
 * Restricciones de Auditoría y Estado:
 * - Mutabilidad: El estado del seguro representa la póliza en tiempo real.
 * - Facturación: No usar para cierres contables (referenciar el snapshot inmutable en Cita).
 */
@Entity
@Table(name = "pacientes")
public class Paciente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;
    private String apellido;

    @Enumerated(EnumType.STRING)
    @Column(length = 10)
    private TipoDocumento tipoDocumento;

    @Column(unique = true)
    private String numeroIdentificacion;

    private LocalDate fechaNacimiento;

    @Enumerated(EnumType.STRING)
    @Column(length = 10)
    private Genero genero;

    @Enumerated(EnumType.STRING)
    @Column(length = 15)
    private GrupoSanguineo grupoSanguineo;


    private String telefono;

    @Email
    private String email;

    private String direccion;


    private String contactoEmergenciaNombre;
    private String contactoEmergenciaTelefono;

    @Enumerated(EnumType.STRING)
    @Column(length = 25)
    private EstadoSeguro estadoSeguro = EstadoSeguro.SIN_SEGURO;

    private String aseguradora;
    private String numeroPoliza;
    private LocalDate fechaVencimientoPoliza;
    private String planCobertura;


    // FK externa: auth-service (Identity)
    @Column(name = "usuario_id", unique = true, nullable = false)
    private Long usuarioId;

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



    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getApellido() { return apellido; }
    public void setApellido(String apellido) { this.apellido = apellido; }

    public TipoDocumento getTipoDocumento() { return tipoDocumento; }
    public void setTipoDocumento(TipoDocumento tipoDocumento) { this.tipoDocumento = tipoDocumento; }

    public String getNumeroIdentificacion() { return numeroIdentificacion; }
    public void setNumeroIdentificacion(String numeroIdentificacion) { this.numeroIdentificacion = numeroIdentificacion; }

    public LocalDate getFechaNacimiento() { return fechaNacimiento; }
    public void setFechaNacimiento(LocalDate fechaNacimiento) { this.fechaNacimiento = fechaNacimiento; }

    public Genero getGenero() { return genero; }
    public void setGenero(Genero genero) { this.genero = genero; }

    public GrupoSanguineo getGrupoSanguineo() { return grupoSanguineo; }
    public void setGrupoSanguineo(GrupoSanguineo grupoSanguineo) { this.grupoSanguineo = grupoSanguineo; }

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getDireccion() { return direccion; }
    public void setDireccion(String direccion) { this.direccion = direccion; }

    public String getContactoEmergenciaNombre() { return contactoEmergenciaNombre; }
    public void setContactoEmergenciaNombre(String contactoEmergenciaNombre) { this.contactoEmergenciaNombre = contactoEmergenciaNombre; }

    public String getContactoEmergenciaTelefono() { return contactoEmergenciaTelefono; }
    public void setContactoEmergenciaTelefono(String contactoEmergenciaTelefono) { this.contactoEmergenciaTelefono = contactoEmergenciaTelefono; }

    public EstadoSeguro getEstadoSeguro() { return estadoSeguro; }
    public void setEstadoSeguro(EstadoSeguro estadoSeguro) { this.estadoSeguro = estadoSeguro; }

    public String getAseguradora() { return aseguradora; }
    public void setAseguradora(String aseguradora) { this.aseguradora = aseguradora; }

    public String getNumeroPoliza() { return numeroPoliza; }
    public void setNumeroPoliza(String numeroPoliza) { this.numeroPoliza = numeroPoliza; }

    public LocalDate getFechaVencimientoPoliza() { return fechaVencimientoPoliza; }
    public void setFechaVencimientoPoliza(LocalDate fechaVencimientoPoliza) { this.fechaVencimientoPoliza = fechaVencimientoPoliza; }

    public String getPlanCobertura() { return planCobertura; }
    public void setPlanCobertura(String planCobertura) { this.planCobertura = planCobertura; }

    public Long getUsuarioId() { return usuarioId; }
    public void setUsuarioId(Long usuarioId) { this.usuarioId = usuarioId; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
