package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.modelo.Usuario;

public interface CoordinadorCursoService {
    Curso asignarProfesorACurso(Long cursoId, Long profesorId);
}