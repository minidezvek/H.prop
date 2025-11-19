package com.sistema.examenes.repositorios;

import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.modelo.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CalificacionExamenRepository extends JpaRepository<CalificacionExamen, Long> {
    List<CalificacionExamen> findByAlumno(Usuario alumno);
}