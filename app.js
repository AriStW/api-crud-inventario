const express = require('express');
const app = express();
const port = 3000;
const dbconnect = require('./config/db');
const productosRoutes = require('./routes/productos');

app.use(express.json());
app.use(productosRoutes);

app.get('/', (req, res) => {
    res.send('el servidore esta funcionando genial');
});

dbconnect().then(() => {
    app.listen(3000, () => {
        console.log("el servidor corre en port 3000");
    })
}).catch (err => {
    console.log("no se puede iniciar el servidor debido a una coneccion con la base de datos");
});
