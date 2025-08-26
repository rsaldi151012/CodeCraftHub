const express = require('express');
const { registerUser } = require('../controllers/userController');
const { validateUser } = require('../validations/userValidation');

const router = express.Router();

router.post('/register', validateUser, registerUser);

module.exports = router;