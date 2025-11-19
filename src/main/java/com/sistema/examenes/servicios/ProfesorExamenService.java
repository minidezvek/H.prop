package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.Examen;
import com.sistema.examenes.modelo.Usuario;

import java.util.List;

public interface ProfesorExamenService {
    Examen crearExamen(Examen examen, Usuario profesor);
    Examen actualizarExamen(Examen examen);
    void eliminarExamen(Long examenId);
    List<Examen> obtenerExamenesPorProfesor(Usuario profesor);
}