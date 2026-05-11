const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/peliculas/:nombre", async (req, res) => {

    const nombre = req.params.nombre;

    try {
        const respuesta = await axios.get(
            `https://www.omdbapi.com/?s=${nombre}&apikey=thewdb`
        );

        res.json(respuesta.data);

    } catch (error) {
        res.status(500).json({ mensaje: "Error al buscar" });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});

