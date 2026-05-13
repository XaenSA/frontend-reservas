import { useState } from 'react';

/**
 * Componente principal para la gestión de Usuarios.
 * Cumple con los estándares de codificación de React (Componentes Funcionales y Hooks).
 * Basado en los casos de uso de "Registro y Listado de Usuarios".
 */
export default function GestionUsuarios() {
  // ==========================================
  // ESTADOS (State)
  // ==========================================
  
  // Estado para almacenar la lista de usuarios
  const [usuarios, setUsuarios] = useState([
    { id: 1, nombre: 'Esteban Castro', correo: 'esteban@email.com', rol: 'Administrador' }
  ]);

  // Estado para controlar los datos del formulario
  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: '',
    correo: '',
    rol: ''
  });

  // ==========================================
  // MÉTODOS Y EVENTOS
  // ==========================================

  /**
   * Captura los datos ingresados en los inputs y actualiza el estado.
   * @param {Object} e - Evento del input
   */
  const manejarCambio = (e) => {
    setNuevoUsuario({
      ...nuevoUsuario,
      [e.target.name]: e.target.value
    });
  };

  /**
   * Guarda un nuevo usuario en la lista cuando se envía el formulario.
   * @param {Object} e - Evento del formulario (submit)
   */
  const guardarUsuario = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    const idNuevo = usuarios.length + 1;
    const usuarioAGuardar = { id: idNuevo, ...nuevoUsuario };
    
    // Actualizamos el estado con el nuevo arreglo
    setUsuarios([...usuarios, usuarioAGuardar]);
    
    // Limpiamos el formulario
    setNuevoUsuario({ nombre: '', correo: '', rol: '' });
  };

  // ==========================================
  // RENDERIZADO (VISTA JSX)
  // ==========================================
  return (
    <div style={{ fontFamily: 'Arial', padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h2>Módulo de Gestión de Usuarios (Frontend)</h2>

      {/* Formulario de registro */}
      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '20px', borderRadius: '8px' }}>
        <h3>Registrar Nuevo Usuario</h3>
        <form onSubmit={guardarUsuario} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre Completo"
            value={nuevoUsuario.nombre}
            onChange={manejarCambio}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="email"
            name="correo"
            placeholder="Correo Electrónico"
            value={nuevoUsuario.correo}
            onChange={manejarCambio}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            name="rol"
            placeholder="Rol (Ej: Cliente, Admin)"
            value={nuevoUsuario.rol}
            onChange={manejarCambio}
            required
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Guardar Usuario
          </button>
        </form>
      </div>

      {/* Tabla de usuarios */}
      <h3>Lista de Usuarios</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Nombre</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Correo</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Rol</th>
          </tr>
        </thead>
        <tbody>
          {/* Iteramos sobre el estado 'usuarios' para generar las filas */}
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{usuario.id}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{usuario.nombre}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{usuario.correo}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{usuario.rol}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}