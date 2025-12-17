const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');
const auth = require('../middleware/authMiddleware');

// auth
router.post('/register', userCtrl.register);
router.post('/login', userCtrl.login);

// protected (opsional: hanya admin)
router.get('/', auth, userCtrl.getUsers);
router.get('/count', auth, userCtrl.countUsers);
router.get('/:id', auth, userCtrl.getUserById);
router.put('/:id', auth, userCtrl.updateUser);
router.delete('/:id', auth, userCtrl.deleteUser);

module.exports = router;
