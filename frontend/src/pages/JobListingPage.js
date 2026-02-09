import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import JobCard from '../components/JobCard';
import { Filter, X } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const JobListingPage = ({ pageType }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    state: searchParams.get('state') || '',
    status: searchParams.get('status') || '',
    search: searchParams.get('q') || ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const getPageConfig = () => {
    switch(pageType) {
      case 'latest':
        return { title: 'Latest Jobs', status: '', category: '' };
      case 'upcoming':
        return { title: 'Upcoming Exams', status: 'upcoming', category: '' };
      case 'ongoing':
        return { title: 'Ongoing Exams', status: 'ongoing', category: '' };
      case 'past':
        return { title: 'Past Exams', status: 'past', category: '' };
      case 'results':
        return { title: 'Results', status: 'result_declared', category: '' };
      case 'admit-card':
        return { title: 'Admit Cards', status: '', category: '' };
      case 'state':
        return { title: 'State Government Jobs', status: '', category: 'state' };
      case 'central':
        return { title: 'Central Government Jobs', status: '', category: 'central' };
      case 'search':
        return { title: `Search Results for "${filters.search}"`, status: '', category: '' };
      default:
        return { title: 'All Jobs', status: '', category: '' };
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [pageType, filters]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const config = getPageConfig();
      const params = new URLSearchParams();
      
      if (config.status) params.append('status', config.status);
      if (config.category) params.append('category', config.category);
      if (filters.category) params.append('category', filters.category);
      if (filters.state) params.append('state', filters.state);
      if (filters.status) params.append('status', filters.status);
      if (filters.search) params.append('search', filters.search);
      params.append('limit', '100');

      const response = await axios.get(`${API}/jobs?${params.toString()}`);
      setJobs(response.data.jobs);
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setFilters({ category: '', state: '', status: '', search: filters.search });
    setSearchParams(filters.search ? { q: filters.search } : {});
  };

  const config = getPageConfig();

  return (
    <div className="min-h-screen bg-slate-50" data-testid="job-listing-page">
      <div className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-[#0F172A] uppercase tracking-tight" data-testid="page-title">{config.title}</h1>
          <p className="text-slate-600 mt-2" data-testid="jobs-count">{jobs.length} jobs found</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 bg-white border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50 transition-colors"
            data-testid="filter-toggle-button"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          
          {(filters.category || filters.state || filters.status) && (
            <button
              onClick={clearFilters}
              className="flex items-center space-x-2 text-sm text-[#DC2626] hover:underline"
              data-testid="clear-filters-button"
            >
              <X className="w-4 h-4" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        {showFilters && (
          <div className="bg-white border border-slate-200 rounded-lg p-6 mb-6" data-testid="filters-panel">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                  data-testid="filter-category"
                >
                  <option value="">All Categories</option>
                  <option value="state">State Government</option>
                  <option value="central">Central Government</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                  data-testid="filter-status"
                >
                  <option value="">All Status</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="past">Past</option>
                  <option value="result_declared">Result Declared</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">State</label>
                <input
                  type="text"
                  value={filters.state}
                  onChange={(e) => handleFilterChange('state', e.target.value)}
                  placeholder="Enter state name"
                  className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                  data-testid="filter-state"
                />
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F172A] mx-auto"></div>
            <p className="mt-4 text-slate-600">Loading jobs...</p>
          </div>
        ) : jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
            <p className="text-slate-600 text-lg">No jobs found</p>
            <p className="text-slate-500 text-sm mt-2">Try adjusting your filters or check back later</p>
          </div>
        )}
      </div>

      <div className="bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-sm h-24 w-full my-4">
        <span>AdSpace - 728x90</span>
      </div>
    </div>
  );
};

export default JobListingPage;