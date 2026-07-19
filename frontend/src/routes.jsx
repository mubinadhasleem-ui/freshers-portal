import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/common/ProtectedRoute';
// Student Pages
import Home from './pages/student/Home';
import Dashboard from './pages/student/Dashboard';
import Events from './pages/student/Events';
import Clubs from './pages/student/Clubs';
import FacultyDirectory from './pages/student/FacultyDirectory';
import Timetable from './pages/student/Timetable';
import RegistrationGuidance from './pages/student/RegistrationGuidance';
import Announcements from './pages/student/Announcements';
import FAQs from './pages/student/FAQs';
import Resources from './pages/student/Resources';
import Scholarships from './pages/student/Scholarships';
import Internships from './pages/student/Internships';
import CompetitiveExams from './pages/student/CompetitiveExams';
import AIChatbotPage from './pages/student/AIChatbotPage';
import SearchResults from './pages/student/SearchResults';
// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageEvents from './pages/admin/ManageEvents';
import ManageClubs from './pages/admin/ManageClubs';
import ManageFaculty from './pages/admin/ManageFaculty';
import ManageTimetable from './pages/admin/ManageTimetable';
import ManageAnnouncements from './pages/admin/ManageAnnouncements';
import ManageResources from './pages/admin/ManageResources';
import ManageScholarships from './pages/admin/ManageScholarships';
import ManageComplaints from './pages/admin/ManageComplaints';
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route path="/clubs" element={<Clubs />} />
      <Route path="/faculty" element={<FacultyDirectory />} />
      <Route path="/timetable" element={<Timetable />} />
      <Route path="/registration" element={<RegistrationGuidance />} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/scholarships" element={<Scholarships />} />
      <Route path="/internships" element={<Internships />} />
      <Route path="/exams" element={<CompetitiveExams />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/faqs" element={<FAQs />} />
       <Route path="/chatbot" element={<AIChatbotPage />} />
      <Route path="/search" element={<SearchResults />} />
      {/* Protected Student Pages */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute allowedRoles={['student', 'admin']}>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      {/* Protected Admin Pages */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/events" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageEvents />
          </ProtectedRoute>
        } 
        />
      <Route 
        path="/admin/clubs" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageClubs />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/faculty" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageFaculty />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/timetable" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageTimetable />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/announcements" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageAnnouncements />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/scholarships" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageScholarships />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/complaints" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <ManageComplaints />
          </ProtectedRoute>
        } 
      />
      {/* Catch-all redirection */}
      <Route path="*" element={<Home />} />
    </Routes>
    );
};
export default AppRoutes;