import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mysql from 'mysql2';
import routes from './api/endPoints.js'; // asegúrate de que exista este archivo

// Crear la conexión a MySQL
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

// Probar conexión
connection.connect((err) => {
  if (err) {
    console.error('❌ Error al conectar a la base de datos:', err);
  } else {
    console.log('✅ Conexión exitosa a la base de datos');
  }
});

// Configuración del servidor
const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use('/', routes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));


