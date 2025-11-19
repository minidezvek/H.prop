package com.sistema.examenes.servicios;

import com.sistema.examenes.excepciones.UsuarioFoundException;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.modelo.UsuarioRol;
import java.util.List;
import java.util.Set;

public interface AdminUsuarioService {
    Usuario crearUsuario(Usuario usuario, Set<UsuarioRol> roles) throws UsuarioFoundException;
    Usuario actualizarUsuario(Usuario usuario);
    void eliminarUsuario(Long usuarioId);
    List<Usuario> listarTodosUsuarios();
    Usuario asignarRoles(Long usuarioId, Set<UsuarioRol> roles);
}