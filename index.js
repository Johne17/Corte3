console.log("Mi primera app en express.js");
require('dotenv').config();
const express = require('express');
const { corsMiddleware } = require('./shared/middleware/cors')

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(corsMiddleware);

app.get('/', (req, res) => {
    console.log(`Sistema de login funcionando correctamente con el puerto ${PORT}`);
    res.json({
        message: '¡Hola! Express funcionando con Mysql',
        timestamp: new Date().toISOString(),
        status: 'success'
    });

});

app.use('/api/v1', require('./routes/auth'));

const startServer = async () => {
    try {
        app.listen(PORT, () => {
            console.log(`Servidor en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log('Error al iniciar todo', error);
    }
}


startServer();