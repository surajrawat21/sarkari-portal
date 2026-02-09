import { Calendar, MapPin, Briefcase, ExternalLink, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  const formatDate = (date) => {
    if (!date) return 'Not specified';
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'upcoming': return 'bg-blue-100 text-blue-700';
      case 'ongoing': return 'bg-green-100 text-green-700';
      case 'past': return 'bg-gray-100 text-gray-700';
      case 'result_declared': return 'bg-purple-100 text-purple-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const isNew = () => {
    const createdDate = new Date(job.created_at);
    const now = new Date();
    const diffDays = Math.floor((now - createdDate) / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  };

  return (
    <Link 
      to={`/jobs/${job.id}`}
      className="job-card block bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-[#0F172A]/20 p-6 group"
      data-testid={`job-card-${job.id}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {isNew() && (
              <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider" data-testid="new-badge">NEW</span>
            )}
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-md ${getStatusColor(job.status)}`} data-testid="job-status">
              {job.status.replace('_', ' ').toUpperCase()}
            </span>
            <span className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-0.5 rounded-md" data-testid="job-category">
              {job.category === 'central' ? 'Central Govt' : 'State Govt'}
            </span>
          </div>
          <h3 className="font-heading text-xl font-semibold text-[#0F172A] group-hover:text-[#DC2626] transition-colors mb-1" data-testid="job-title">
            {job.title}
          </h3>
          <p className="text-slate-600 text-sm font-medium" data-testid="job-organization">{job.organization}</p>
        </div>
        <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-[#DC2626] transition-colors flex-shrink-0" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {job.post_name && (
          <div className="flex items-center text-sm text-slate-600">
            <Briefcase className="w-4 h-4 mr-2 text-slate-400" />
            <span data-testid="job-post">{job.post_name}</span>
          </div>
        )}
        {job.total_vacancies && (
          <div className="flex items-center text-sm text-slate-600">
            <span className="font-medium mr-1">Vacancies:</span>
            <span data-testid="job-vacancies">{job.total_vacancies}</span>
          </div>
        )}
        {job.state && (
          <div className="flex items-center text-sm text-slate-600">
            <MapPin className="w-4 h-4 mr-2 text-slate-400" />
            <span data-testid="job-state">{job.state}</span>
          </div>
        )}
        {job.exam_date && (
          <div className="flex items-center text-sm text-slate-600">
            <Calendar className="w-4 h-4 mr-2 text-slate-400" />
            <span data-testid="job-exam-date">{formatDate(job.exam_date)}</span>
          </div>
        )}
      </div>

      {job.application_end_date && (
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center text-sm">
            <Clock className="w-4 h-4 mr-2 text-[#DC2626]" />
            <span className="text-slate-600">Last Date:</span>
            <span className="font-semibold text-[#DC2626] ml-1" data-testid="job-last-date">{formatDate(job.application_end_date)}</span>
          </div>
          <span className="text-xs text-slate-500" data-testid="job-views">{job.views || 0} views</span>
        </div>
      )}
    </Link>
  );
};

export default JobCard;