package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.Curso;
import java.util.List;

public interface AdminCursoService {
    Curso crearCurso(Curso curso);
    Curso actualizarCurso(Curso curso);
    void eliminarCurso(Long cursoId);
    List<Curso> listarTodosCursos();
}