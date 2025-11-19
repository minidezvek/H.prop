package com.sistema.examenes.repositorios;

import com.sistema.examenes.modelo.EntregaTarea;
import com.sistema.examenes.modelo.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EntregaTareaRepository extends JpaRepository<EntregaTarea, Long> {
    List<EntregaTarea> findByAlumno(Usuario alumno);
}