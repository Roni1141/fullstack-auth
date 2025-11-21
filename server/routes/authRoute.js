const express = require('express');
const router = express.Router()
const authContoller = require('../controllers/authController');
const auth = require('../middleware/auth')

router.post('/register', authContoller.register);
router.post('/login', authContoller.login);
router.get('/profile', auth,authContoller.getProfile);

module.exports = router;