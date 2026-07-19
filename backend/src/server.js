const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const errorHandler = require('./middleware/errorHandler');
const complaintController = require('./controllers/complaintController');
const authMiddleware = require('./middleware/authMiddleware');
const adminMiddleware = require('./middleware/adminMiddleware');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const adminRoutes = require('./routes/adminRoutes');
const eventRoutes = require('./routes/eventRoutes');
const clubRoutes = require('./routes/clubRoutes');
const facultyRoutes = require('./routes/facultyRoutes');
const timetableRoutes = require('./routes/timetableRoutes');
const announcementRoutes = require('./routes/announcementRoutes');
const resourceRoutes = require('./routes/resourceRoutes');
const scholarshipRoutes = require('./routes/scholarshipRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const geminiRoutes = require('./routes/geminiRoutes');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({
  message: 'Freshers Portal API is running',
  health: '/api/health'
}));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const routeEntries = [
  { path: '/api/auth', router: authRoutes },
  { path: '/api/students', router: studentRoutes },
  { path: '/api/admins', router: adminRoutes },
  { path: '/api/events', router: eventRoutes },
  { path: '/api/clubs', router: clubRoutes },
  { path: '/api/faculty', router: facultyRoutes },
  { path: '/api/timetable', router: timetableRoutes },
  { path: '/api/announcements', router: announcementRoutes },
  { path: '/api/resources', router: resourceRoutes },
  { path: '/api/scholarships', router: scholarshipRoutes },
  { path: '/api/complaints', router: complaintRoutes },
  { path: '/api/gemini', router: geminiRoutes },
];

routeEntries.forEach(({ path, router }) => {
  if (router && typeof router === 'function') {
    app.use(path, router);
  }
});

const studentComplaintRouter = express.Router();
studentComplaintRouter.get('/', authMiddleware, complaintController.getStudentComplaints);
studentComplaintRouter.post('/', authMiddleware, complaintController.submitComplaint);
app.use('/api/student/complaints', studentComplaintRouter);

const adminComplaintRouter = express.Router();
adminComplaintRouter.get('/', [authMiddleware, adminMiddleware], complaintController.getAllComplaints);
adminComplaintRouter.put('/:id', [authMiddleware, adminMiddleware], complaintController.resolveComplaint);
app.use('/api/admin/complaints', adminComplaintRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found', available: ['/api/health'] });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend router tree established safely on port ${PORT}`));