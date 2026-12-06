const express = require('express');
const app = express();
const port = 3000;
app.get('/mensaje' , (req, res) => {
    res.json({mensaje: 'Hola desde le servidor :)'});
}); app.listen(port, () => {
    console.log(`Servidor ejecutándose en http://localhost:${port}`)});
app.get('/nombre' , (req, res) => {
    res.json({mensaje: 'Alan Ricardo Sanchez Cantos , Desarrollo Basado en Plataformas'})});
    