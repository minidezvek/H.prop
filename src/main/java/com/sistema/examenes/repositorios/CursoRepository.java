package com.sistema.examenes.repositorios;

import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.modelo.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CursoRepository extends JpaRepository<Curso, Long> {
    List<Curso> findByAlumnosContaining(Usuario alumno);
    List<Curso> findByProfesor(Usuario profesor);
    // 🔥 NUEVO: Para coordinador
    Curso findByCursoId(Long cursoId);
}