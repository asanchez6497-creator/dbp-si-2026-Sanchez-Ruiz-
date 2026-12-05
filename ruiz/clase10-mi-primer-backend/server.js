const express = require("express");
const app = express();
const PORT = 3000;

app.get('/mensaje', (req, res) => {

    res.json({mensaje: "Hola desde el servidor"});

}); 

app.get('/autor', (req, res) => {

  res.send('Autor: Juan Sebastián Ruiz Giler - Asignatura: Desarrollo Basado en Plataformas, paralelo B');

});
app.listen(PORT, () => {

console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
