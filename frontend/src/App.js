import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'sonner';
import PublicLayout from './components/PublicLayout';
import HomePage from './pages/HomePage';
import JobListingPage from './pages/JobListingPage';
import JobDetailPage from './pages/JobDetailPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminJobsPage from './pages/AdminJobsPage';
import AdminSubscribersPage from './pages/AdminSubscribersPage';

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="App">
          <Toaster position="top-right" richColors />
          <Routes>
            <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
            <Route path="/latest-jobs" element={<PublicLayout><JobListingPage pageType="latest" /></PublicLayout>} />
            <Route path="/upcoming-exams" element={<PublicLayout><JobListingPage pageType="upcoming" /></PublicLayout>} />
            <Route path="/ongoing-exams" element={<PublicLayout><JobListingPage pageType="ongoing" /></PublicLayout>} />
            <Route path="/past-exams" element={<PublicLayout><JobListingPage pageType="past" /></PublicLayout>} />
            <Route path="/results" element={<PublicLayout><JobListingPage pageType="results" /></PublicLayout>} />
            <Route path="/admit-card" element={<PublicLayout><JobListingPage pageType="admit-card" /></PublicLayout>} />
            <Route path="/state-jobs" element={<PublicLayout><JobListingPage pageType="state" /></PublicLayout>} />
            <Route path="/central-jobs" element={<PublicLayout><JobListingPage pageType="central" /></PublicLayout>} />
            <Route path="/search" element={<PublicLayout><JobListingPage pageType="search" /></PublicLayout>} />
            <Route path="/jobs/:id" element={<PublicLayout><JobDetailPage /></PublicLayout>} />
            
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/jobs" element={<AdminJobsPage />} />
            <Route path="/admin/subscribers" element={<AdminSubscribersPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
