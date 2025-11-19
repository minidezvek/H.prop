    package com.sistema.examenes.modelo;

    import javax.persistence.*;
    import java.util.HashSet;
    import java.util.Set;

    @Entity
    @Table(name = "cursos")
    public class Curso {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long cursoId;

        private String nombre;
        private String codigo;

        @ManyToMany
        @JoinTable(
                name = "curso_alumno",
                joinColumns = @JoinColumn(name = "curso_id"),
                inverseJoinColumns = @JoinColumn(name = "alumno_id")
        )
        private Set<Usuario> alumnos = new HashSet<>();

        @ManyToOne
        private Usuario profesor;

        // Constructores
        public Curso() {}

        // Getters y setters
        public Long getCursoId() { return cursoId; }
        public void setCursoId(Long cursoId) { this.cursoId = cursoId; }

        public String getNombre() { return nombre; }
        public void setNombre(String nombre) { this.nombre = nombre; }

        public String getCodigo() { return codigo; }
        public void setCodigo(String codigo) { this.codigo = codigo; }

        public Set<Usuario> getAlumnos() { return alumnos; }
        public void setAlumnos(Set<Usuario> alumnos) { this.alumnos = alumnos; }

        public Usuario getProfesor() { return profesor; }
        public void setProfesor(Usuario profesor) { this.profesor = profesor; }
    }