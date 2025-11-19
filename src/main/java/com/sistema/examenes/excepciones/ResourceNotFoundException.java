package com.sistema.examenes.excepciones;

public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException() {
        super("Recurso no encontrado");
    }

    public ResourceNotFoundException(String mensaje) {
        super(mensaje);
    }
}