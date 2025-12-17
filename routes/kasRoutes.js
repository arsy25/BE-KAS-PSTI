const express = require('express');
const router = express.Router();
const kasCtrl = require('../controllers/kasController');
const auth = require('../middleware/authMiddleware');

// semua endpoint kas butuh login
router.get('/', auth, kasCtrl.getKas);               // ?user_id=optional
router.get('/count', auth, kasCtrl.countAllKas);
router.get('/count/:user_id', auth, kasCtrl.countKasByUser);
router.get('/:id', auth, kasCtrl.getKasById);
router.post('/', auth, kasCtrl.createKas);
router.put('/:id', auth, kasCtrl.updateKas);
router.delete('/:id', auth, kasCtrl.deleteKas);

module.exports = router;
