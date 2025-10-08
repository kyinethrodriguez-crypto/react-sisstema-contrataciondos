import connection from '../database.js'; // o ajusta la ruta si tu conexión está en otro archivo

// 🟢 Función para login
export const login = (req, res) => {
  const { correo, contraseña } = req.body;
  const query = 'SELECT * FROM usuarios WHERE correo = ? AND contraseña = ?';

  connection.query(query, [correo, contraseña], (err, results) => {
    if (err) {
      console.error('Error al iniciar sesión:', err);
      return res.status(500).json({ message: 'Error en el servidor' });
    }

    if (results.length > 0) {
      res.json({ success: true, message: 'Inicio de sesión exitoso' });
    } else {
      res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
    }
  });
};

// 🟣 Función para registro
export const registro = (req, res) => {
  const { nombre, correo, contraseña } = req.body;
  const query = 'INSERT INTO usuarios (nombre, correo, contraseña) VALUES (?, ?, ?)';

  connection.query(query, [nombre, correo, contraseña], (err, results) => {
    if (err) {
      console.error('Error al registrar usuario:', err);
      return res.status(500).json({ message: 'Error en el servidor' });
    }

    res.json({ success: true, message: 'Usuario registrado exitosamente' });
  });
};

