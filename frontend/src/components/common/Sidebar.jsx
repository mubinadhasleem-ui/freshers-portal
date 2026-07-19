import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, LayoutDashboard, Calendar, Users, Briefcase, GraduationCap, 
  MapPin, Clock, BookOpen, Megaphone, HelpCircle, FileText, 
  TrendingUp, Bot, Settings, ListCollapse, MessageSquareDot 
} from 'lucide-react';
const Sidebar = ({ isOpen, onClose, isVisible }) => {
  const { user } = useAuth();

  if (!isVisible) return null;
  const isAdmin = user && user.role === 'admin';
  const studentLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, protected: true },
    { to: '/events', label: 'Campus Events', icon: Calendar },
    { to: '/clubs', label: 'Clubs & Sports', icon: Users },
    { to: '/faculty', label: 'Faculty Directory', icon: GraduationCap },
    { to: '/timetable', label: 'Class Timetable', icon: Clock },
    { to: '/registration', label: 'Registration Info', icon: MapPin },
    { to: '/announcements', label: 'Announcements', icon: Megaphone },
    { to: '/scholarships', label: 'Scholarships & Schemes', icon: TrendingUp },
    { to: '/internships', label: 'Internships', icon: Briefcase },
    { to: '/exams', label: 'Competitive Exams', icon: BookOpen },
    { to: '/resources', label: 'Resources & Downloads', icon: FileText },
    { to: '/faqs', label: 'FAQs & Help', icon: HelpCircle },
    { to: '/chatbot', label: 'Gemini AI Assistant', icon: Bot },
  ];
  const adminLinks = [
    { to: '/admin', label: 'Admin Dashboard', icon: Settings },
    { to: '/admin/events', label: 'Manage Events', icon: Calendar },
    { to: '/admin/clubs', label: 'Manage Clubs', icon: Users },
    { to: '/admin/faculty', label: 'Manage Faculty', icon: GraduationCap },
    { to: '/admin/timetable', label: 'Manage Timetable', icon: Clock },
    { to: '/admin/announcements', label: 'Manage Alerts', icon: Megaphone },
    { to: '/admin/scholarships', label: 'Manage Schemes', icon: TrendingUp },
    { to: '/admin/resources', label: 'Manage Resources', icon: FileText },
    { to: '/admin/complaints', label: 'Manage Complaints', icon: MessageSquareDot },
    { to: '/', label: 'Exit Admin Area', icon: Home },
  ];
    const linksToRender = isAdmin ? adminLinks : studentLinks;
    return (
         <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100 bg-black opacity-50 d-md-none" 
          style={{ zIndex: 1030 }}
          onClick={onClose}
        />
      )}
      {/* Sidebar container */}
      <aside 
        className={`bg-dark border-end border-secondary glass-panel p-3 position-fixed position-md-sticky top-0 start-0 h-100`} 
        style={{
          width: '260px',
          minWidth: '260px',
          zIndex: 1040,
          transform: typeof window !== 'undefined' && window.innerWidth < 768 ? (isOpen ? 'translateX(0)' : 'translateX(-100%)') : 'none',
          transition: 'transform 0.3s ease',
          overflowY: 'auto',

          height: 'calc(100vh - 64px)',
          left: 0,
        }}
      >
        {/* Style tag to inject responsive rules directly */}
        <style>
            {`        `}</style>
        <div className="d-flex flex-column h-100">
          <div className="d-flex align-items-center justify-content-between mb-4 d-md-none">
            <h5 className="mb-0 text-white font-bold">Navigation</h5>
            <button className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="mb-3 text-muted text-uppercase small tracking-wider fw-bold">
            {isAdmin ? 'Admin Console' : 'Freshers Portal Menu'}
          </div>
          <div className="nav flex-column gap-1 flex-grow-1">
            {linksToRender.map((link) => {
              if (link.protected && !user) return null;
              
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/' || link.to === '/admin'}
                  className={({ isActive }) => 
                    `nav-link-custom ${isActive ? 'active' : ''}`
                  }
                  onClick={onClose}
                >
                  <Icon size={18} />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </div>
          <div className="pt-3 border-top border-secondary mt-3">
            <div className="glass-panel p-2 text-center rounded bg-secondary-subtle">
              <small className="text-muted d-block">Academic Year</small>
              <span className="text-info fw-bold font-monospace">2026 - 2027</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
export default Sidebar;



