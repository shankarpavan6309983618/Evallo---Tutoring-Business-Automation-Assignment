const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Organisation, User, Log } = require('../models');
const sequelize = require('../db');

async function register(req, res) {
  const { orgName, adminName, email, password } = req.body;
  if (!orgName || !email || !password) return res.status(400).json({ message: 'Missing fields' });
  const t = await sequelize.transaction();
  try {
    const org = await Organisation.create({ name: orgName }, { transaction: t });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ organisation_id: org.id, email, password_hash: hash, name: adminName }, { transaction: t });
    await Log.create({ organisation_id: org.id, user_id: user.id, action: 'organisation_created', meta: { orgName }}, { transaction: t });
    await t.commit();
    const token = jwt.sign({ userId: user.id, orgId: org.id }, process.env.JWT_SECRET || 'super_secret_change_me', { expiresIn: '8h' });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name }});
  } catch (err) {
    await t.rollback();
    console.error(err);
    res.status(500).json({ message: 'Register failed', error: err.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
  const user = await User.findOne({ where: { email }});
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
  await Log.create({ organisation_id: user.organisation_id, user_id: user.id, action: 'login', meta: {}});
  const token = jwt.sign({ userId: user.id, orgId: user.organisation_id }, process.env.JWT_SECRET || 'super_secret_change_me', { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, email: user.email, name: user.name }});
}

module.exports = { register, login };
