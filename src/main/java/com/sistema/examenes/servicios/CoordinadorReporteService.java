package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.Usuario;
import java.util.Map;

public interface CoordinadorReporteService {
    Map<String, Object> generarReporteAcademico(Long alumnoId);
}