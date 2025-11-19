package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.modelo.Usuario;
import java.util.List;

public interface CursoService {
    List<Curso> obtenerCursosPorAlumno(Usuario alumno);
}