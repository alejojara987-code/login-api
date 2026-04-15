const express = require('express');
const app = express();
const ModelUser = require('./models');
const dbconnect = require('./config');
const bcrypt = require('bcrypt');

const router = express.Router();

app.use(express.json());

/* Crear usuario */
router.post('/', async (req, res) => {
  try {
    const { nomUser, passUser } = req.body;

    const hashedPassword = await bcrypt.hash(passUser, 10);

    const user = await ModelUser.create({
      nomUser,
      passUser: hashedPassword
    });

    res.send(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* Login */
router.post('/login', async (req, res) => {
  try {
    const { nomUser, passUser } = req.body;

    const user = await ModelUser.findOne({ nomUser });

    if (!user) {
      return res.status(404).send('Usuario no encontrado');
    }

    const validPassword = await bcrypt.compare(passUser, user.passUser);

    if (!validPassword) {
      return res.status(401).send('Contraseña incorrecta');
    }

    res.send('Login exitoso');
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* Obtener todos */
router.get('/', async (req, res) => {
  try {
    const respuesta = await ModelUser.find();
    res.send(respuesta);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* Obtener por ID */
router.get('/:id', async (req, res) => {
  try {
    const respuesta = await ModelUser.findById(req.params.id);
    res.send(respuesta);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* Actualizar */
router.put('/:id', async (req, res) => {
  try {
    const respuesta = await ModelUser.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.send(respuesta);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* Eliminar */
router.delete('/:id', async (req, res) => {
  try {
    const respuesta = await ModelUser.findByIdAndDelete(req.params.id);
    res.send(respuesta);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.use(router);

app.listen(3005, () => {
  console.log('Servidor escuchando en el puerto 3005');
});

dbconnect();

