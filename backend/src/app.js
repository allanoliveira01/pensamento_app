import express from "express"
import cors from "cors"
import { erroHandler } from "./middleware/errorHandler.js"
import {conn} from "./config/sequelize.js"
import "./shared/database/association.js"

import usuarioRouters from "./features/usuario/usuarioRouters.js"
import pensamentoRouters from "./features/pensamento/pensamentoRouters.js"

const app = express()

conn.sync()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
}))
app.use(express.json())


app.use("/api/v1/usuarios", usuarioRouters)
app.use("/api/v1/pensamentos", pensamentoRouters)


app.use((request, response) => {
    response.status(404).json({
        success: false,
        statusCode: 404,
        message: "Rota não encontrada",
    });
});

app.use(erroHandler)

export default app;