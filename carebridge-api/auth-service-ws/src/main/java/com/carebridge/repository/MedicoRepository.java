package com.carebridge.repository; 

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.carebridge.Medico;
import com.carebridge.enums.Especialidad;
import com.carebridge.enums.EstadoDoctor;

import java.util.List;
import java.util.Optional;

@Repository
public interface MedicoRepository extends JpaRepository<Medico, Long> {

    List<Medico> findByEspecialidad(Especialidad especialidad);
    List<Medico> findByEstado(EstadoDoctor estado);
    List<Medico> findByDisponible(Boolean disponible);

    boolean existsByNumeroLicencia(String numeroLicencia);
    Optional<Medico> findByNumeroLicencia(String numeroLicencia);
    boolean existsByNumeroLicenciaAndIdNot(String numero, Long id);

    Optional<Medico> findByUserId(Long userId);
}