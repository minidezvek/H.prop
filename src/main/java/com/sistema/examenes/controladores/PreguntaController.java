package com.sistema.examenes.controladores;

import com.sistema.examenes.modelo.Examen;
import com.sistema.examenes.modelo.Pregunta;
import com.sistema.examenes.servicios.ExamenService;
import com.sistema.examenes.servicios.PreguntaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/pregunta")
@CrossOrigin(origins = "http://localhost:4200") // Más seguro que "*"
public class PreguntaController {

    @Autowired
    private PreguntaService preguntaService;

    @Autowired
    private ExamenService examenService;

    @PostMapping("/")
    public ResponseEntity<Pregunta> guardarPregunta(@RequestBody Pregunta pregunta){
        return ResponseEntity.ok(preguntaService.agregarPregunta(pregunta));
    }

    @PutMapping("/")
    public ResponseEntity<Pregunta> actualizarPregunta(@RequestBody Pregunta pregunta){
        return ResponseEntity.ok(preguntaService.actualizarPregunta(pregunta));
    }

    @GetMapping("/examen/{examenId}")
    public ResponseEntity<List<Pregunta>> listarPreguntasDelExamen(@PathVariable("examenId") Long examenId){
        Examen examen = examenService.obtenerExamen(examenId);
        Set<Pregunta> preguntas = examen.getPreguntas();

        List<Pregunta> listaPreguntas = new ArrayList<>(preguntas);
        int numeroPreguntasExamen = examen.getNumeroDePreguntas();

        if(listaPreguntas.size() > numeroPreguntasExamen){
            listaPreguntas = listaPreguntas.subList(0, numeroPreguntasExamen);
        }

        Collections.shuffle(listaPreguntas);
        return ResponseEntity.ok(listaPreguntas);
    }

    @GetMapping("/{preguntaId}")
    public ResponseEntity<Pregunta> listarPreguntaPorId(@PathVariable("preguntaId") Long preguntaId){
        Pregunta pregunta = preguntaService.obtenerPregunta(preguntaId);
        if (pregunta == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(pregunta);
    }

    @DeleteMapping("/{preguntaId}")
    public ResponseEntity<Void> eliminarPregunta(@PathVariable("preguntaId") Long preguntaId){
        preguntaService.eliminarPregunta(preguntaId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/examen/todos/{examenId}")
    public ResponseEntity<Set<Pregunta>> listarPreguntaDelExamenComoAdministrador(@PathVariable("examenId") Long examenId){
        return ResponseEntity.ok(preguntaService.obtenerPreguntasDelExamen(examenId));
    }

    @PostMapping("/evaluar-examen")
    public ResponseEntity<Map<String, Object>> evaluarExamen(@RequestBody List<Pregunta> preguntas){
        double puntosMaximos = 0;
        int respuestasCorrectas = 0;
        int intentos = 0;

        if (preguntas.isEmpty()) {
            Map<String, Object> respuesta = new HashMap<>();
            respuesta.put("puntosMaximos", 0.0);
            respuesta.put("respuestasCorrectas", 0);
            respuesta.put("intentos", 0);
            return ResponseEntity.ok(respuesta);
        }

        // Ahora puntosMaximos es Double, no String
        double puntosTotalesExamen = preguntas.get(0).getExamen().getPuntosMaximos();
        int totalPreguntasExamen = preguntas.get(0).getExamen().getNumeroDePreguntas();
        double puntosPorPregunta = puntosTotalesExamen / totalPreguntasExamen;

        for(Pregunta p : preguntas){
            Pregunta preguntaGuardada = preguntaService.obtenerPregunta(p.getPreguntaId());
            if(preguntaGuardada != null && preguntaGuardada.getRespuesta().equals(p.getRespuestaDada())){
                respuestasCorrectas++;
                puntosMaximos += puntosPorPregunta;
            }
            if(p.getRespuestaDada() != null && !p.getRespuestaDada().trim().isEmpty()){
                intentos++;
            }
        }

        Map<String, Object> respuestas = new HashMap<>();
        respuestas.put("puntosMaximos", puntosMaximos);
        respuestas.put("respuestasCorrectas", respuestasCorrectas);
        respuestas.put("intentos", intentos);
        return ResponseEntity.ok(respuestas);
    }
}