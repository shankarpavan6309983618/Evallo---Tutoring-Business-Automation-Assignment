const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const ctrl = require('../controllers/teamController');
router.use(authMiddleware);

router.get('/', ctrl.listTeams);
router.post('/', ctrl.createTeam);
router.post('/:teamId/assign', ctrl.assignEmployee);
router.post('/:teamId/unassign', ctrl.unassignEmployee);

module.exports = router;
