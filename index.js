import express from "express";
import productosRoutes from "./routes/productos.routes.js";

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/productos", productosRoutes);

app.get("/", (req, res) => {
  res.redirect("/productos");
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));
