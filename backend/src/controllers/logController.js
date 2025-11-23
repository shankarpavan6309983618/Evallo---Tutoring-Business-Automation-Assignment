const { Log } = require('../models');

async function listLogs(req, res) {
  const orgId = req.user.orgId;
  const logs = await Log.findAll({ where: { organisation_id: orgId }, order: [['id','DESC']], limit: 200 });
  res.json(logs);
}

module.exports = { listLogs };
