package com.sistema.examenes.modelo;

import javax.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "mallas_curriculares")
public class MallaCurricular {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long mallaId;

    private String nombre;
    private String urlImagen; // Ruta de la imagen (puede ser URL o ruta en servidor)
    private LocalDate fechaCreacion;

    // Constructor
    public MallaCurricular() {
        this.fechaCreacion = LocalDate.now();
    }

    // Getters y setters
    public Long getMallaId() { return mallaId; }
    public void setMallaId(Long mallaId) { this.mallaId = mallaId; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getUrlImagen() { return urlImagen; }
    public void setUrlImagen(String urlImagen) { this.urlImagen = urlImagen; }

    public LocalDate getFechaCreacion() { return fechaCreacion; }
    public void setFechaCreacion(LocalDate fechaCreacion) { this.fechaCreacion = fechaCreacion; }
}