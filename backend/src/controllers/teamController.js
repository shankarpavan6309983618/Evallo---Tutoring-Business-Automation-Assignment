const { Team, EmployeeTeam, Employee, Log } = require('../models');

async function listTeams(req, res) {
  const orgId = req.user.orgId;
  const teams = await Team.findAll({ where: { organisation_id: orgId }});
  res.json(teams);
}

async function createTeam(req, res) {
  const orgId = req.user.orgId;
  const { name, description } = req.body;
  const team = await Team.create({ organisation_id: orgId, name, description });
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'team_created', meta: { teamId: team.id }});
  res.status(201).json(team);
}

async function assignEmployee(req, res) {
  const orgId = req.user.orgId;
  const teamId = req.params.teamId;
  const { employeeId } = req.body;
  // Basic check omitted for brevity; in prod verify ownership of employee & team
  const et = await EmployeeTeam.create({ employee_id: employeeId, team_id: teamId });
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'assigned_employee_to_team', meta: { employeeId, teamId }});
  res.json(et);
}

async function unassignEmployee(req, res) {
  const orgId = req.user.orgId;
  const teamId = req.params.teamId;
  const { employeeId } = req.body;
  const et = await EmployeeTeam.findOne({ where: { employee_id: employeeId, team_id: teamId }});
  if (et) await et.destroy();
  await Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'unassigned_employee_from_team', meta: { employeeId, teamId }});
  res.json({ message: 'unassigned' });
}

module.exports = { listTeams, createTeam, assignEmployee, unassignEmployee };
