const express = require("express");
const app = express();
const Puerto = 3000 ;

app.use(express.json());


let usuarios = [];



app.get("/usuarios", (req, res) => {
    res.json(usuarios);
});




app.post("/usuarios", (req, res) => {
    const usuario = req.body;    
    usuarios.push(usuario);       

    res.json({
        mensaje: "Usuario creado correctamente",
        usuario
    });
});

app.put("/usuarios/:id", (req, res) => {
    const id = req.params.id;  
    usuarios[id] = req.body;    

    res.json({
        mensaje: "Usuario actualizado",
        usuario: usuarios[id]
    });
});



app.delete("/usuarios/:id", (req, res) => {
  const id = req.params.id;
  usuarios.splice(id, 1);
  res.json({ mensaje: "Usuario eliminado correctamente" });
});



app.listen(Puerto, () => {
    console.log(`Servidor corriendo en http://localhost:${Puerto}`);
});