package com.sistema.examenes.excepciones;

// DEBE HEREDAR DE RuntimeException, NO DE Exception
public class UsuarioNotFoundException extends RuntimeException {

    public UsuarioNotFoundException() {
        super("Usuario no encontrado.");
    }

    public UsuarioNotFoundException(String mensaje) {
        super(mensaje);
    }
}