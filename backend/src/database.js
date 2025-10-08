import mysql from 'mysql2';
import 'dotenv/config';

// Configuración de la conexión a MySQL
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '', // tu contraseña si tienes una
  database: process.env.DB_NAME || 'madepro_db',
  port: process.env.DB_PORT || 3306
});

// Verificar conexión
connection.connect(err => {
  if (err) {
    console.error('❌ Error al conectar a la base de datos:', err);
  } else {
    console.log('✅ Conexión exitosa a la base de datos.');
  }
});

export default connection;
