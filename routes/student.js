import express from 'express';
import authMiddleware from '../middleware/auth.js';
import { getTable, updateRow, createRow } from '../utils/dataStore.js';

const router = express.Router();
router.use(authMiddleware(['student']));

router.get('/dashboard', async (req, res) => {
  const students = await getTable('students');
  const student = students.find((item) => item.id === req.user.userId);
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  const enrollments = await getTable('enrollments');
  const courses = await getTable('courses');
  const fees = await getTable('fees');
  const results = await getTable('results');
  const attendance = await getTable('attendance');
  const timetable = await getTable('timetables');

  const profile = { id: student.id, name: student.name, email: student.email, department_id: student.department_id };
  const studentEnrollments = enrollments
    .filter((item) => item.student_id === student.id)
    .map((item) => ({
      id: item.id,
      course_id: item.course_id,
      course_name: courses.find((c) => c.id === item.course_id)?.name || 'Unknown',
      instructor: courses.find((c) => c.id === item.course_id)?.instructor || '',
    }));
  const studentFees = fees.filter((item) => item.student_id === student.id);
  const studentResults = results
    .filter((item) => item.student_id === student.id)
    .map((item) => ({
      id: item.id,
      course_id: item.course_id,
      course_name: courses.find((c) => c.id === item.course_id)?.name || 'Unknown',
      marks: item.marks,
      grade: item.grade,
    }));
  const studentAttendance = attendance.filter((item) => item.student_id === student.id);
  const presentCount = studentAttendance.filter((item) => item.status === 'Present').length;
  const attendancePercentage = studentAttendance.length ? Math.round((presentCount / studentAttendance.length) * 100) : 0;
  const studentTimetable = timetable.filter((item) => item.department_id === student.department_id || studentEnrollments.some((en) => en.course_id === item.course_id));

  res.json({
    profile,
    enrollments: studentEnrollments,
    fees: studentFees,
    results: studentResults,
    attendance: {
      percentage: attendancePercentage,
      total: studentAttendance.length,
      present: presentCount,
      absent: studentAttendance.length - presentCount,
    },
    timetable: studentTimetable,
  });
});

router.get('/profile', async (req, res) => {
  const students = await getTable('students');
  const student = students.find((item) => item.id === req.user.userId);
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  res.json({ id: student.id, name: student.name, email: student.email, department_id: student.department_id });
});

router.put('/profile', async (req, res) => {
  const updated = await updateRow('students', req.user.userId, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Student not found' });
  }
  res.json({ message: 'Profile updated' });
});

router.get('/enrollments', async (req, res) => {
  const enrollments = await getTable('enrollments');
  const courses = await getTable('courses');
  const studentEnrollments = enrollments
    .filter((item) => item.student_id === req.user.userId)
    .map((item) => ({
      id: item.id,
      course_name: courses.find((c) => c.id === item.course_id)?.name || 'Unknown',
      credits: courses.find((c) => c.id === item.course_id)?.credits || 0,
      instructor: courses.find((c) => c.id === item.course_id)?.instructor || '',
    }));
  res.json(studentEnrollments);
});

router.post('/enrollments', async (req, res) => {
  const { course_id } = req.body;
  if (!course_id) {
    return res.status(400).json({ error: 'Course ID is required' });
  }
  await createRow('enrollments', { student_id: req.user.userId, course_id: Number(course_id) });
  res.json({ message: 'Enrolled successfully' });
});

router.get('/fees', async (req, res) => {
  const fees = await getTable('fees');
  res.json(fees.filter((item) => item.student_id === req.user.userId));
});

router.get('/attendance', async (req, res) => {
  const attendance = await getTable('attendance');
  const studentAttendance = attendance.filter((item) => item.student_id === req.user.userId);
  const present = studentAttendance.filter((item) => item.status === 'Present').length;
  const total = studentAttendance.length;
  res.json({
    records: studentAttendance,
    total,
    present,
    absent: total - present,
    percentage: total ? Math.round((present / total) * 100) : 0,
  });
});

router.get('/timetable', async (req, res) => {
  const students = await getTable('students');
  const student = students.find((item) => item.id === req.user.userId);
  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }
  const timetable = await getTable('timetables');
  const enrollments = await getTable('enrollments');
  const studentCourseIds = enrollments.filter((item) => item.student_id === student.id).map((item) => item.course_id);
  const schedule = timetable.filter((item) => item.department_id === student.department_id || studentCourseIds.includes(item.course_id));
  res.json(schedule);
});

router.get('/notices', async (req, res) => {
  const notices = await getTable('notices');
  res.json(notices.sort((a, b) => new Date(b.date) - new Date(a.date)));
});

router.post('/complaints', async (req, res) => {
  const { subject, message, type } = req.body;
  if (!subject || !message || !type) {
    return res.status(400).json({ error: 'Subject, message, and type are required' });
  }

  const complaint = await createRow('complaints', {
    student_id: req.user.userId,
    subject,
    message,
    type,
    status: 'Open',
    created_at: new Date().toISOString(),
    response: '',
  });

  res.json({ message: 'Complaint submitted successfully', complaintId: complaint.id });
});

router.get('/complaints', async (req, res) => {
  const complaints = await getTable('complaints');
  const studentComplaints = complaints.filter((item) => item.student_id === req.user.userId);
  res.json(studentComplaints.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
});

router.get('/events', async (req, res) => {
  const events = await getTable('events');
  const registrations = await getTable('event_registrations');
  const registeredEventIds = registrations.filter((item) => item.student_id === req.user.userId).map((item) => item.event_id);
  res.json(events.map((event) => ({
    ...event,
    registered: registeredEventIds.includes(event.id),
  })));
});

router.get('/events/registered', async (req, res) => {
  const registrations = await getTable('event_registrations');
  const events = await getTable('events');
  const studentRegistrations = registrations.filter((item) => item.student_id === req.user.userId);
  res.json(studentRegistrations.map((item) => ({
    ...item,
    event: events.find((event) => event.id === item.event_id) || null,
  })));
});

router.post('/events/register', async (req, res) => {
  const { event_id } = req.body;
  if (!event_id) {
    return res.status(400).json({ error: 'Event ID is required' });
  }

  const events = await getTable('events');
  const event = events.find((item) => item.id === Number(event_id));
  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  const registrations = await getTable('event_registrations');
  const existing = registrations.find((item) => item.student_id === req.user.userId && item.event_id === event.id);
  if (existing) {
    return res.status(409).json({ error: 'You are already registered for this event' });
  }

  await createRow('event_registrations', {
    student_id: req.user.userId,
    event_id: event.id,
    registered_at: new Date().toISOString(),
  });
  res.json({ message: 'Registered for event successfully' });
});

router.get('/results', async (req, res) => {
  const results = await getTable('results');
  const courses = await getTable('courses');
  res.json(results.filter((item) => item.student_id === req.user.userId).map((item) => ({
    id: item.id,
    course_name: courses.find((c) => c.id === item.course_id)?.name || 'Unknown',
    marks: item.marks,
    grade: item.grade,
  })));
});

router.get('/history', async (req, res) => {
  const history = await getTable('login_history');
  const studentHistory = history.filter((item) => item.user_id === req.user.userId);
  res.json(studentHistory.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)).slice(0, 20));
});

export default router;
