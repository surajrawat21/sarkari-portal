import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Briefcase, TrendingUp, Eye, MousePointerClick, Calendar, Award } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchStats();
  }, [navigate]);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/jobs/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F172A] mx-auto"></div>
            <p className="mt-4 text-slate-600">Loading dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const statCards = [
    { title: 'Total Jobs', value: stats?.totalJobs || 0, icon: Briefcase, color: 'bg-blue-50 text-blue-700', iconBg: 'bg-blue-100' },
    { title: 'Upcoming Exams', value: stats?.upcomingJobs || 0, icon: Calendar, color: 'bg-green-50 text-green-700', iconBg: 'bg-green-100' },
    { title: 'Ongoing Exams', value: stats?.ongoingJobs || 0, icon: TrendingUp, color: 'bg-orange-50 text-orange-700', iconBg: 'bg-orange-100' },
    { title: 'Results Declared', value: stats?.results || 0, icon: Award, color: 'bg-purple-50 text-purple-700', iconBg: 'bg-purple-100' },
    { title: 'Total Views', value: stats?.totalViews || 0, icon: Eye, color: 'bg-indigo-50 text-indigo-700', iconBg: 'bg-indigo-100' },
    { title: 'Total Clicks', value: stats?.totalClicks || 0, icon: MousePointerClick, color: 'bg-pink-50 text-pink-700', iconBg: 'bg-pink-100' },
  ];

  return (
    <AdminLayout>
      <div data-testid="admin-dashboard">
        <div className="mb-8">
          <h2 className="font-heading text-3xl font-bold text-[#0F172A] uppercase mb-2">Dashboard Overview</h2>
          <p className="text-slate-600">Monitor your portal performance and statistics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statCards.map((stat, idx) => (
            <div key={idx} className={`${stat.color} border-2 border-transparent rounded-lg p-6 transition-all hover:shadow-lg`} data-testid={`stat-card-${idx}`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.iconBg} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-sm font-medium opacity-80 uppercase tracking-wide mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <h3 className="font-heading text-xl font-semibold text-[#0F172A] uppercase mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={() => navigate('/admin/jobs?action=add')}
                className="w-full text-left px-4 py-3 bg-[#DC2626] text-white rounded-md hover:bg-[#DC2626]/90 transition-all font-medium"
                data-testid="add-job-button"
              >
                ✚ Add New Job/Exam
              </button>
              <button
                onClick={() => navigate('/admin/jobs')}
                className="w-full text-left px-4 py-3 bg-[#0F172A] text-white rounded-md hover:bg-[#0F172A]/90 transition-all font-medium"
                data-testid="manage-jobs-button"
              >
                📋 Manage All Jobs
              </button>
              <button
                onClick={() => navigate('/admin/subscribers')}
                className="w-full text-left px-4 py-3 bg-slate-700 text-white rounded-md hover:bg-slate-600 transition-all font-medium"
                data-testid="view-subscribers-button"
              >
                👥 View Subscribers
              </button>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <h3 className="font-heading text-xl font-semibold text-[#0F172A] uppercase mb-4">System Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-600">Platform Status</span>
                <span className="text-green-600 font-medium">• Active</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-600">Total Database Records</span>
                <span className="font-medium">{stats?.totalJobs || 0}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-600">Average Views per Job</span>
                <span className="font-medium">{stats?.totalJobs > 0 ? Math.round(stats.totalViews / stats.totalJobs) : 0}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-600">Click-through Rate</span>
                <span className="font-medium">{stats?.totalViews > 0 ? ((stats.totalClicks / stats.totalViews) * 100).toFixed(1) : 0}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;