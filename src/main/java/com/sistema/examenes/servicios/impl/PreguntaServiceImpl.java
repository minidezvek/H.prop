package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.excepciones.ResourceNotFoundException;
import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.modelo.Examen;
import com.sistema.examenes.modelo.Pregunta;
import com.sistema.examenes.repositorios.ExamenRepository;
import com.sistema.examenes.repositorios.PreguntaRepository;
import com.sistema.examenes.servicios.PreguntaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class PreguntaServiceImpl implements PreguntaService {

    @Autowired
    private PreguntaRepository preguntaRepository;

    @Autowired
    private ExamenRepository examenRepository;

    @Override
    public Pregunta agregarPregunta(Pregunta pregunta) {
        return preguntaRepository.save(pregunta);
    }

    @Override
    public Pregunta actualizarPregunta(Pregunta pregunta) {
        return preguntaRepository.save(pregunta);
    }

    @Override
    public Set<Pregunta> obtenerPreguntas() {
        return new HashSet<>(preguntaRepository.findAll());
    }

    @Override
    public Pregunta obtenerPregunta(Long preguntaId) {
        return preguntaRepository.findById(preguntaId)
                .orElseThrow(() -> new ResourceNotFoundException("Pregunta no encontrada con ID: " + preguntaId));
    }

    @Override
    public Set<Pregunta> obtenerPreguntasDelExamen(Long examenId) {
        Examen examen = examenRepository.findById(examenId)
                .orElseThrow(() -> new ResourceNotFoundException("Examen no encontrado con ID: " + examenId));
        return new HashSet<>(preguntaRepository.findByExamen(examen));
    }

    @Override
    public void eliminarPregunta(Long preguntaId) {
        preguntaRepository.deleteById(preguntaId);
    }

    @Override
    public Map<String, Object> evaluarExamen(List<Pregunta> preguntasRespondidas) {
        if (preguntasRespondidas == null || preguntasRespondidas.isEmpty()) {
            throw new IllegalArgumentException("No se enviaron preguntas para evaluar");
        }

        // Validar que todas las preguntas pertenezcan al mismo examen
        Long examenId = preguntasRespondidas.get(0).getExamen().getExamenId();
        Examen examen = examenRepository.findById(examenId)
                .orElseThrow(() -> new ResourceNotFoundException("Examen no encontrado"));

        double puntosTotales = examen.getPuntosMaximos();
        int totalPreguntasExamen = examen.getNumeroDePreguntas();
        if (totalPreguntasExamen <= 0) {
            throw new IllegalStateException("El examen debe tener al menos 1 pregunta");
        }
        double puntosPorPregunta = puntosTotales / totalPreguntasExamen;

        int respuestasCorrectas = 0;
        int intentos = 0;
        double puntosObtenidos = 0.0;

        for (Pregunta p : preguntasRespondidas) {
            // Validar que la pregunta pertenezca al examen
            if (!examenId.equals(p.getExamen().getExamenId())) {
                throw new IllegalArgumentException("Todas las preguntas deben pertenecer al mismo examen");
            }

            Pregunta preguntaGuardada = obtenerPregunta(p.getPreguntaId());
            if (p.getRespuestaDada() != null && !p.getRespuestaDada().trim().isEmpty()) {
                intentos++;
                if (preguntaGuardada.getRespuesta().equals(p.getRespuestaDada())) {
                    respuestasCorrectas++;
                    puntosObtenidos += puntosPorPregunta;
                }
            }
        }

        Map<String, Object> resultado = new HashMap<>();
        resultado.put("puntosObtenidos", puntosObtenidos);
        resultado.put("puntosTotales", puntosTotales);
        resultado.put("respuestasCorrectas", respuestasCorrectas);
        resultado.put("totalPreguntas", preguntasRespondidas.size());
        resultado.put("intentos", intentos);
        return resultado;
    }
}