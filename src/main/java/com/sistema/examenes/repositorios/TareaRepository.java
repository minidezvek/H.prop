package com.sistema.examenes.repositorios;

import com.sistema.examenes.modelo.Tarea;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TareaRepository extends JpaRepository<Tarea, Long> {
    List<Tarea> findByCursoCursoId(Long cursoId);
}