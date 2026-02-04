const express = require('express');
const router = express.Router();
const { register, login } = require('../../../controllers/authController');
const {registerSchema,validate}=require('../../../api/utils/authValidator')

router.post('/register', validate(registerSchema), register);
router.post('/login', login);

module.exports = router;