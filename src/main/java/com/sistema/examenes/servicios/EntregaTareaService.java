package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.EntregaTarea;
import com.sistema.examenes.modelo.Usuario;
import java.util.List;

public interface EntregaTareaService {
    List<EntregaTarea> obtenerEntregasPorAlumno(Usuario alumno);
    EntregaTarea entregarTarea(EntregaTarea entrega);
}