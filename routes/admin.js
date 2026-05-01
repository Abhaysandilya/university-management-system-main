import express from 'express';
import authMiddleware from '../middleware/auth.js';
import { getTable, createRow, updateRow, deleteRow } from '../utils/dataStore.js';

const router = express.Router();
router.use(authMiddleware(['admin']));

router.get('/dashboard', async (req, res) => {
  const students = await getTable('students');
  const courses = await getTable('courses');
  const fees = await getTable('fees');
  const pending = fees.filter((item) => item.status === 'pending');
  res.json({
    students: students.length,
    courses: courses.length,
    totalFees: fees.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    pendingPayments: pending.length,
  });
});

router.get('/analytics', async (req, res) => {
  const students = await getTable('students');
  const courses = await getTable('courses');
  const fees = await getTable('fees');
  const attendance = await getTable('attendance');
  const complaints = await getTable('complaints');
  const results = await getTable('results');

  const attendanceTrend = [...new Set(attendance.map((item) => item.date))]
    .sort()
    .slice(-7)
    .map((date) => ({
      date,
      present: attendance.filter((item) => item.date === date && item.status === 'Present').length,
      total: attendance.filter((item) => item.date === date).length,
    }));

  const gradeDistribution = results.reduce((distribution, item) => {
    distribution[item.grade] = (distribution[item.grade] || 0) + 1;
    return distribution;
  }, {});

  res.json({
    totalStudents: students.length,
    totalCourses: courses.length,
    totalFees: fees.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    pendingPayments: fees.filter((item) => item.status === 'pending').length,
    openComplaints: complaints.filter((item) => item.status !== 'Resolved').length,
    attendanceTrend,
    gradeDistribution,
  });
});

router.get('/attendance/reports', async (req, res) => {
  const students = await getTable('students');
  const attendance = await getTable('attendance');
  const reports = students.map((student) => {
    const records = attendance.filter((item) => item.student_id === student.id);
    const present = records.filter((item) => item.status === 'Present').length;
    return {
      student_id: student.id,
      student_name: student.name,
      totalClasses: records.length,
      present,
      absent: records.length - present,
      attendancePercentage: records.length ? Math.round((present / records.length) * 100) : 0,
    };
  });
  res.json(reports);
});

const tableRoutes = (table) => {
  router.get(`/${table}`, async (req, res) => {
    const rows = await getTable(table);
    res.json(rows);
  });

  router.post(`/${table}`, async (req, res) => {
    const payload = req.body;
    const row = await createRow(table, payload);
    res.json({ message: `${table} created`, id: row.id });
  });

  router.put(`/${table}/:id`, async (req, res) => {
    const updated = await updateRow(table, req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: `${table.slice(0, -1)} not found` });
    }
    res.json({ message: `${table} updated` });
  });

  router.delete(`/${table}/:id`, async (req, res) => {
    await deleteRow(table, req.params.id);
    res.json({ message: `${table} deleted` });
  });
};

['students', 'courses', 'departments', 'faculty', 'fees', 'results', 'enrollments', 'events', 'notices', 'complaints', 'attendance', 'timetables', 'event_registrations'].forEach(tableRoutes);

router.get('/event-registrations', async (req, res) => {
  const registrations = await getTable('event_registrations');
  const events = await getTable('events');
  const students = await getTable('students');
  const data = registrations.map((registration) => ({
    ...registration,
    event: events.find((item) => item.id === registration.event_id) || null,
    student: students.find((item) => item.id === registration.student_id) || null,
  }));
  res.json(data);
});

router.get('/reports', async (req, res) => {
  const students = await getTable('students');
  const fees = await getTable('fees');
  res.json({
    students: students.map(({ id, name, email }) => ({ id, name, email })),
    fees: fees.map(({ id, student_id, amount, status }) => ({ id, student_id, amount, status })),
  });
});

export default router;
