const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const ctrl = require('../controllers/logController');
router.use(authMiddleware);

router.get('/', ctrl.listLogs);

module.exports = router;
