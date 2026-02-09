import { useEffect, useState } from 'react';
import { Bell, TrendingUp, FileText, Calendar, Award, MapPin } from 'lucide-react';
import axios from 'axios';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [latestJobs, setLatestJobs] = useState([]);
  const [upcomingExams, setUpcomingExams] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const [featuredRes, latestRes, upcomingRes, resultsRes] = await Promise.all([
        axios.get(`${API}/jobs?featured=true&limit=3`),
        axios.get(`${API}/jobs?limit=6`),
        axios.get(`${API}/jobs?status=upcoming&limit=4`),
        axios.get(`${API}/jobs?status=result_declared&limit=4`)
      ]);

      setFeaturedJobs(featuredRes.data.jobs);
      setLatestJobs(latestRes.data.jobs);
      setUpcomingExams(upcomingRes.data.jobs);
      setResults(resultsRes.data.jobs);
    } catch (error) {
      console.error('Failed to fetch home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setSubscribing(true);
    try {
      await axios.post(`${API}/auth/subscribe`, { email });
      toast.success('Successfully subscribed to job alerts!');
      setEmail('');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Subscription failed');
    } finally {
      setSubscribing(false);
    }
  };

  const categories = [
    { title: 'Latest Jobs', icon: FileText, count: latestJobs.length, color: 'bg-blue-50 text-blue-700 border-blue-200', link: '/latest-jobs' },
    { title: 'Upcoming Exams', icon: Calendar, count: upcomingExams.length, color: 'bg-green-50 text-green-700 border-green-200', link: '/upcoming-exams' },
    { title: 'Results', icon: Award, count: results.length, color: 'bg-purple-50 text-purple-700 border-purple-200', link: '/results' },
    { title: 'Admit Cards', icon: FileText, count: 0, color: 'bg-orange-50 text-orange-700 border-orange-200', link: '/admit-card' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F172A] mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="home-page">
      <section className="bg-gradient-to-br from-slate-50 to-white py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-[#0F172A] uppercase tracking-tight mb-4" data-testid="hero-title">
              SARKARI NAUKRI PORTAL
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              Your one-stop destination for all Government Jobs, Exams, Results & Admit Cards across India
            </p>
            <SearchBar />
          </div>

          <div className="bg-[#DC2626] text-white py-3 px-4 rounded-lg shadow-sm">
            <div className="flex items-center justify-center space-x-2">
              <Bell className="w-5 h-5 animate-pulse" />
              <div className="marquee flex-1">
                <div className="marquee-content">
                  <span className="font-medium mr-8" data-testid="marquee-text">🔥 SSC CGL 2024 Applications Open | 🎯 UPSC Prelims Admit Card Released | ⚡ Railway Group D Results Out | 📢 Bank PO Exam Dates Announced</span>
                  <span className="font-medium mr-8">🔥 SSC CGL 2024 Applications Open | 🎯 UPSC Prelims Admit Card Released | ⚡ Railway Group D Results Out | 📢 Bank PO Exam Dates Announced</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category, idx) => (
              <a
                key={idx}
                href={category.link}
                className={`${category.color} border-2 rounded-lg p-6 hover:shadow-lg transition-all group`}
                data-testid={`category-${idx}`}
              >
                <category.icon className="w-10 h-10 mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-heading text-lg font-semibold uppercase mb-1">{category.title}</h3>
                <p className="text-2xl font-bold">{category.count}+</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {featuredJobs.length > 0 && (
        <section className="py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0F172A] uppercase tracking-tight" data-testid="featured-section-title">Featured Jobs</h2>
              <TrendingUp className="w-8 h-8 text-[#DC2626]" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {featuredJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0F172A] uppercase tracking-tight mb-8" data-testid="latest-jobs-title">Latest Jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {latestJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          <div className="text-center">
            <a href="/latest-jobs" className="inline-block bg-[#0F172A] text-white px-8 py-3 rounded-md font-medium uppercase tracking-wide hover:bg-[#0F172A]/90 transition-all" data-testid="view-all-jobs-button">
              View All Jobs
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0F172A] uppercase tracking-tight mb-6" data-testid="upcoming-exams-title">Upcoming Exams</h2>
              <div className="space-y-4">
                {upcomingExams.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0F172A] uppercase tracking-tight mb-6" data-testid="results-title">Latest Results</h2>
              <div className="space-y-4">
                {results.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#0F172A] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Bell className="w-12 h-12 mx-auto mb-4 text-[#DC2626]" />
          <h2 className="font-heading text-3xl font-bold uppercase mb-4" data-testid="newsletter-title">Get Job Alerts</h2>
          <p className="text-slate-300 mb-6">Subscribe to receive instant notifications for new government jobs and exam updates</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 h-12 px-4 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              required
              data-testid="newsletter-email-input"
            />
            <button
              type="submit"
              disabled={subscribing}
              className="bg-[#DC2626] text-white px-6 py-3 rounded-md font-medium uppercase tracking-wide hover:bg-[#DC2626]/90 transition-all disabled:opacity-50"
              data-testid="newsletter-subscribe-button"
            >
              {subscribing ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        </div>
      </section>

      <div className="bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-sm h-24 w-full my-4">
        <span>AdSpace - 728x90</span>
      </div>
    </div>
  );
};

export default HomePage;