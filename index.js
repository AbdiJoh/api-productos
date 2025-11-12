const express = require("express");
const cors = require("cors");
const conection = require('./database/conection');  // Nota: corregí el typo 'conection' si es necesario
const { default: mongoose } = require("mongoose");
const swaggerUI = require('swagger-ui-express');
const swaggerDocumentation = require('./swagger.json'); 
const path = require('path');  // Agrega esto para servir archivos estáticos

conection();

const SistemaRoutes = require("./routes/sistema.routes");
const ProvedorRoutes = require("./routes/provedor.routes");

const { version } = require('mongoose');  // Nota: esto parece innecesario, pero lo dejo
const app = express();
const PORT = 3690;

app.use(cors());
app.use('/doc', swaggerUI.serve, swaggerUI.setup(swaggerDocumentation));

// NUEVO: Sirve archivos estáticos (para rapi-doc.html y swagger.json)
app.use(express.static(path.join(__dirname)));  // Sirve todo desde la raíz del proyecto

// NUEVO: Ruta para RapiDoc
app.get('/rapi-doc', (req, res) => {
    res.sendFile(path.join(__dirname, 'rapi-doc.html'));
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/Sistema", SistemaRoutes);
app.use("/api/v1/Provedor", ProvedorRoutes);

app.listen(PORT, () => {
    console.log(`El server is running on http://localhost:${PORT}`);
    console.log(`Swagger UI: http://localhost:${PORT}/doc`);
    console.log(`RapiDoc: http://localhost:${PORT}/rapi-doc`);  // Nuevo log
});