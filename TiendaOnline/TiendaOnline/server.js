/*const express = require("express")
const { MongoClient } = require("mongodb")

const app = express()
app.use(express.json())

const url = "mongodb://localhost:27017"
const client = new MongoClient(url)

let db

async function conectarDB() {
    await client.connect()
    db = client.db("tienda_virtual")
    console.log("Conectado a MongoDB")
}

conectarDB()

app.get("/productos", async (req, res) => {
    const productos = await db.collection("productos").find().toArray()
    res.json(productos)
})

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000")
})*/

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// CONEXION A MONGODB ATLAS
mongoose.connect("mongodb+srv://natasandoval85:admin123@cluster0.xxxxx.mongodb.net/senaDB")
.then(() => console.log("✅ Conectado a MongoDB Atlas"))
.catch(err => console.log("❌ Error de conexión", err));

// RUTA DE PRUEBA
app.get("/", (req, res) => {
    res.send("Servidor funcionando 🚀");
});

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});