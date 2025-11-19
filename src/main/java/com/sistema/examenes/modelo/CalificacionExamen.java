package com.sistema.examenes.modelo;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "calificaciones_examenes")
public class CalificacionExamen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long calificacionId;

    @ManyToOne
    private Usuario alumno;

    @ManyToOne
    private Examen examen;

    private Double puntosObtenidos;
    private LocalDateTime fechaRendicion;

    // Constructores
    public CalificacionExamen() {}

    // Getters y setters
    public Long getCalificacionId() { return calificacionId; }
    public void setCalificacionId(Long calificacionId) { this.calificacionId = calificacionId; }

    public Usuario getAlumno() { return alumno; }
    public void setAlumno(Usuario alumno) { this.alumno = alumno; }

    public Examen getExamen() { return examen; }
    public void setExamen(Examen examen) { this.examen = examen; }

    public Double getPuntosObtenidos() { return puntosObtenidos; }
    public void setPuntosObtenidos(Double puntosObtenidos) { this.puntosObtenidos = puntosObtenidos; }

    public LocalDateTime getFechaRendicion() { return fechaRendicion; }
    public void setFechaRendicion(LocalDateTime fechaRendicion) { this.fechaRendicion = fechaRendicion; }
}