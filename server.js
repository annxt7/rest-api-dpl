const express = require("express");
const logger = require("morgan");
const errorhandler = require("errorhandler");
const bodyParser = require("body-parser");
//Creamos un objetos para almacenar las cuentas
let store = {};
//Array dentro de store para almacenar las cuentas
store.accounts = [];
let app = express();
//Aquí se configuran los middlewares
app.use(bodyParser.json());
app.use(logger("dev"));
app.use(errorhandler());

//Obtener las cuentas
app.get("/accounts", (req, res) => {
  res.status(200).send(store.accounts);
});

app.get("/accounts/:id", (req, res) => {
 let id = Number(req.params.id);
let consulta = store.accounts.find(acc => acc.id === id);
  if (consulta) {
    res.status(200).json(consulta);
  } else {
    res.status(404).send("La cuenta no existe");
  }
});

//Añadir una nueva cuenta
app.post("/accounts", (req, res) => {
  let newAccount = req.body;
  let id = store.accounts.length;
  store.accounts.push({id:id, ...newAccount});
  res.status(201).send({ id: id });
});

//Modificar una cuenta
app.put("/accounts/:id", (req, res) => {
  store.accounts[req.params.id] = req.body;
  res.status(200).send(store.accounts[req.params.id]);
});

//Borrar una cuenta
app.delete("/accounts/:id", (req, res) => {
  store.accounts.splice(req.params.id, 1);
  res.status(204).send();
});

app.listen(3000);
