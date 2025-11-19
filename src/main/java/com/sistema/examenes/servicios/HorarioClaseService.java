package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.HorarioClase;
import java.util.List;

public interface HorarioClaseService {
    HorarioClase crearHorario(HorarioClase horario);
    List<HorarioClase> obtenerHorariosPorCurso(Long cursoId);
}