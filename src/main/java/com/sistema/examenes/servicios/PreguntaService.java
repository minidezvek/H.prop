package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.Pregunta;
import java.util.List;
import java.util.Set;
import java.util.Map;

public interface PreguntaService {

    Pregunta agregarPregunta(Pregunta pregunta);

    Pregunta actualizarPregunta(Pregunta pregunta);

    Set<Pregunta> obtenerPreguntas();

    Pregunta obtenerPregunta(Long preguntaId);

    // 🔥 CAMBIADO: Ahora recibe Long en lugar de Examen
    Set<Pregunta> obtenerPreguntasDelExamen(Long examenId);

    void eliminarPregunta(Long preguntaId);

    // 🔥 Eliminado: listarPregunta es redundante con obtenerPregunta

    // 🔥 NUEVO: Método para evaluación de exámenes
    Map<String, Object> evaluarExamen(List<Pregunta> preguntasRespondidas);
}