import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getTable, setTable, createRow } from '../utils/dataStore.js';

const router = express.Router();

const createToken = (user) => {
  return jwt.sign(
    { userId: user.id, role: user.role, email: user.email },
    process.env.JWT_SECRET ?? 'secret-key',
    { expiresIn: '6h' }
  );
};

router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({ error: 'Email, password, and role are required' });
    }

    const table = role === 'admin' ? 'admins' : 'students';
    const users = await getTable(table);
    const user = users.find((item) => item.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = createToken({ id: user.id, role, email: user.email });
    await createRow('login_history', { user_id: user.id, role, event_type: 'login', ip_address: req.ip, created_at: new Date().toISOString() });

    res.cookie('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 6 * 60 * 60 * 1000,
    });
    res.json({ message: 'Login successful', role });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to login. Please try again later.' });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, department_id } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const students = await getTable('students');
    const existing = students.find((item) => item.email === email);
    if (existing) {
      return res.status(409).json({ error: 'Email already in use' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const student = await createRow('students', {
      name,
      email,
      password: hashed,
      department_id: department_id || null,
    });
    res.json({ message: 'Student registered successfully', studentId: student.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to register. Please try again later.' });
  }
});

router.post('/forgot-password', async (req, res) => {
  const { email, role } = req.body;
  if (!email || !role) {
    return res.status(400).json({ error: 'Email and role are required' });
  }

  const table = role === 'admin' ? 'admins' : 'students';
  const users = await getTable(table);
  const user = users.find((item) => item.email === email);
  if (!user) {
    return res.status(404).json({ error: 'Account not found' });
  }

  res.json({ message: 'Password reset instructions would be sent by email in a real app.' });
});

router.post('/change-password', async (req, res) => {
  try {
    const { email, role, oldPassword, newPassword } = req.body;
    if (!email || !role || !oldPassword || !newPassword) {
      return res.status(400).json({ error: 'Email, role, old and new passwords are required' });
    }

    const table = role === 'admin' ? 'admins' : 'students';
    const users = await getTable(table);
    const user = users.find((item) => item.email === email);
    if (!user) {
      return res.status(404).json({ error: 'Account not found' });
    }

    const passwordMatch = await bcrypt.compare(oldPassword, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Old password is incorrect' });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    await setTable(table, users.map((item) => (item.id === user.id ? { ...item, password: hashed } : item)));
    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to change password. Please try again later.' });
  }
});

router.get('/me', async (req, res) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET ?? 'secret-key');
    const table = payload.role === 'admin' ? 'admins' : 'students';
    const users = await getTable(table);
    const user = users.find((item) => item.id === payload.userId);
    if (!user) {
      return res.status(401).json({ error: 'Invalid authentication' });
    }

    if (payload.role === 'admin') {
      return res.json({ id: user.id, name: user.name, email: user.email, role: 'admin' });
    }

    return res.json({ id: user.id, name: user.name, email: user.email, department_id: user.department_id, role: 'student' });
  } catch (error) {
    console.error(error);
    return res.status(401).json({ error: 'Invalid authentication' });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out successfully' });
});

export default router;
