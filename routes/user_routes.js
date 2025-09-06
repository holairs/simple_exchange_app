const express = require('express');
const router = express.Router();
const controller = require("../controllers/User/user")

router.get('/', (req, res) => {
        res.send('hello world');
});

router.post('/create_user', controller.CrearUsuario);

router.get('/get_users', controller.ObtenerUsuarios);

router.get('/transaccion', controller.Transaccion);

module.exports = router;
