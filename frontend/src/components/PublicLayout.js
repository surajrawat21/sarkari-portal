import { Link, useLocation } from 'react-router-dom';
import { Briefcase, FileText, Calendar, MapPin, Award, Bell } from 'lucide-react';

const PublicLayout = ({ children }) => {
  const location = useLocation();

  const navLinks = [
    { path: '/latest-jobs', label: 'Latest Jobs', icon: Briefcase },
    { path: '/upcoming-exams', label: 'Upcoming Exams', icon: Calendar },
    { path: '/ongoing-exams', label: 'Ongoing Exams', icon: FileText },
    { path: '/results', label: 'Results', icon: Award },
    { path: '/admit-card', label: 'Admit Card', icon: FileText },
    { path: '/state-jobs', label: 'State Jobs', icon: MapPin },
    { path: '/central-jobs', label: 'Central Jobs', icon: Briefcase },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#0F172A] rounded flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading text-xl font-bold text-[#0F172A] uppercase tracking-tight" data-testid="logo">SARKARI PORTAL</span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.slice(0, 4).map(link => (
                <Link 
                  key={link.path}
                  to={link.path} 
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all ${
                    location.pathname === link.path 
                      ? 'bg-[#0F172A] text-white' 
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                  data-testid={`nav-${link.path.replace('/', '')}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link 
              to="/admin/login" 
              className="bg-[#DC2626] text-white px-4 py-2 rounded-md font-medium text-sm uppercase tracking-wide hover:bg-[#DC2626]/90 transition-all"
              data-testid="admin-login-button"
            >
              Admin Login
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 overflow-x-auto">
            <div className="flex space-x-4 text-sm">
              {navLinks.map(link => (
                <Link 
                  key={link.path}
                  to={link.path} 
                  className="flex items-center space-x-1 text-slate-600 hover:text-[#DC2626] whitespace-nowrap transition-colors"
                  data-testid={`secondary-nav-${link.path.replace('/', '')}`}
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-[#0F172A] text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-heading text-lg font-bold uppercase mb-4">SARKARI PORTAL</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Your trusted source for government job notifications, exam updates, and admit cards across India.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-sm font-semibold uppercase mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/latest-jobs" className="text-slate-400 hover:text-white transition-colors">Latest Jobs</Link></li>
                <li><Link to="/upcoming-exams" className="text-slate-400 hover:text-white transition-colors">Upcoming Exams</Link></li>
                <li><Link to="/results" className="text-slate-400 hover:text-white transition-colors">Results</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-semibold uppercase mb-4">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/state-jobs" className="text-slate-400 hover:text-white transition-colors">State Jobs</Link></li>
                <li><Link to="/central-jobs" className="text-slate-400 hover:text-white transition-colors">Central Jobs</Link></li>
                <li><Link to="/admit-card" className="text-slate-400 hover:text-white transition-colors">Admit Cards</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-semibold uppercase mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2024 SarkariPortal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;