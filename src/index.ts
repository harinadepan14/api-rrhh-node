import 'dotenv/config';
import express from 'express';
import empleadosRoutes from './routes/empleados.routes';

const app = express();
const PORT = 5000;

app.use(express.json());

app.get('/',(req,res) => {
    res.send('API funcionando ');
});

app.use('/empleados',empleadosRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});