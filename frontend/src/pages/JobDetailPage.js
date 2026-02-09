import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Calendar, MapPin, Briefcase, ExternalLink, FileText, DollarSign, Users, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const JobDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      const response = await axios.get(`${API}/jobs/${id}`);
      setJob(response.data);
    } catch (error) {
      console.error('Failed to fetch job details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyClick = async () => {
    try {
      await axios.post(`${API}/jobs/${id}/click`);
      window.open(job.apply_url, '_blank');
    } catch (error) {
      console.error('Failed to record click:', error);
      window.open(job.apply_url, '_blank');
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Not specified';
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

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

  if (!job) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">Job not found</h2>
          <button onClick={() => navigate('/')} className="mt-4 text-[#DC2626] hover:underline">Go back home</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{job.title} - {job.organization} | SarkariPortal</title>
        <meta name="description" content={`${job.title} by ${job.organization}. ${job.post_name ? `Post: ${job.post_name}.` : ''} ${job.total_vacancies ? `Total Vacancies: ${job.total_vacancies}.` : ''} Apply now!`} />
        <meta name="keywords" content={`${job.title}, ${job.organization}, government jobs, sarkari naukri, ${job.state || 'India'}`} />
      </Helmet>

      <div className="min-h-screen bg-slate-50" data-testid="job-detail-page">
        <div className="bg-white border-b border-slate-200 py-8">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider" data-testid="job-status">
                    {job.status.replace('_', ' ')}
                  </span>
                  <span className="bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1 rounded-full" data-testid="job-category">
                    {job.category === 'central' ? 'Central Government' : 'State Government'}
                  </span>
                </div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#0F172A] uppercase mb-2" data-testid="job-title">{job.title}</h1>
                <p className="text-xl text-slate-600 font-medium" data-testid="job-organization">{job.organization}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h2 className="font-heading text-2xl font-semibold text-[#0F172A] uppercase mb-4">Job Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {job.post_name && (
                    <div className="flex items-start space-x-3">
                      <Briefcase className="w-5 h-5 text-slate-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-slate-500">Post Name</p>
                        <p className="font-medium text-slate-900" data-testid="job-post-name">{job.post_name}</p>
                      </div>
                    </div>
                  )}
                  {job.total_vacancies && (
                    <div className="flex items-start space-x-3">
                      <Users className="w-5 h-5 text-slate-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-slate-500">Total Vacancies</p>
                        <p className="font-medium text-slate-900" data-testid="job-vacancies">{job.total_vacancies}</p>
                      </div>
                    </div>
                  )}
                  {job.state && (
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-slate-500">Location</p>
                        <p className="font-medium text-slate-900" data-testid="job-location">{job.state}</p>
                      </div>
                    </div>
                  )}
                  {job.department && (
                    <div className="flex items-start space-x-3">
                      <Briefcase className="w-5 h-5 text-slate-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-slate-500">Department</p>
                        <p className="font-medium text-slate-900" data-testid="job-department">{job.department}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {job.eligibility && (
                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h2 className="font-heading text-2xl font-semibold text-[#0F172A] uppercase mb-4">Eligibility</h2>
                  <div className="prose prose-slate max-w-none">
                    <p className="text-slate-700 whitespace-pre-line" data-testid="job-eligibility">{job.eligibility}</p>
                  </div>
                </div>
              )}

              {job.age_limit && (
                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h2 className="font-heading text-2xl font-semibold text-[#0F172A] uppercase mb-4">Age Limit</h2>
                  <p className="text-slate-700" data-testid="job-age-limit">{job.age_limit}</p>
                </div>
              )}

              {job.application_fee && (
                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h2 className="font-heading text-2xl font-semibold text-[#0F172A] uppercase mb-4">Application Fee</h2>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-5 h-5 text-[#DC2626]" />
                    <p className="text-slate-700" data-testid="job-fee">{job.application_fee}</p>
                  </div>
                </div>
              )}

              {job.selection_process && (
                <div className="bg-white border border-slate-200 rounded-lg p-6">
                  <h2 className="font-heading text-2xl font-semibold text-[#0F172A] uppercase mb-4">Selection Process</h2>
                  <div className="prose prose-slate max-w-none">
                    <p className="text-slate-700 whitespace-pre-line" data-testid="job-selection-process">{job.selection_process}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-[#DC2626] text-white rounded-lg p-6 sticky top-24">
                <h3 className="font-heading text-xl font-bold uppercase mb-4">Important Dates</h3>
                <div className="space-y-3">
                  {job.application_start_date && (
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm opacity-90">Application Start</p>
                        <p className="font-semibold" data-testid="job-start-date">{formatDate(job.application_start_date)}</p>
                      </div>
                    </div>
                  )}
                  {job.application_end_date && (
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm opacity-90">Last Date to Apply</p>
                        <p className="font-semibold" data-testid="job-end-date">{formatDate(job.application_end_date)}</p>
                      </div>
                    </div>
                  )}
                  {job.exam_date && (
                    <div className="flex items-start space-x-2">
                      <Calendar className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm opacity-90">Exam Date</p>
                        <p className="font-semibold" data-testid="job-exam-date">{formatDate(job.exam_date)}</p>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleApplyClick}
                  className="w-full mt-6 bg-white text-[#DC2626] px-6 py-3 rounded-md font-bold uppercase tracking-wide hover:bg-slate-100 transition-all flex items-center justify-center space-x-2"
                  data-testid="apply-now-button"
                >
                  <span>Apply Now</span>
                  <ExternalLink className="w-5 h-5" />
                </button>

                {job.official_notification_url && (
                  <a
                    href={job.official_notification_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full mt-3 bg-[#0F172A] text-white px-6 py-3 rounded-md font-medium text-center uppercase tracking-wide hover:bg-[#0F172A]/90 transition-all"
                    data-testid="notification-link"
                  >
                    View Notification
                  </a>
                )}

                {job.result_url && (
                  <a
                    href={job.result_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full mt-3 border-2 border-white text-white px-6 py-3 rounded-md font-medium text-center uppercase tracking-wide hover:bg-white hover:text-[#DC2626] transition-all"
                    data-testid="result-link"
                  >
                    Check Result
                  </a>
                )}

                {job.admit_card_url && (
                  <a
                    href={job.admit_card_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full mt-3 border-2 border-white text-white px-6 py-3 rounded-md font-medium text-center uppercase tracking-wide hover:bg-white hover:text-[#DC2626] transition-all"
                    data-testid="admit-card-link"
                  >
                    Download Admit Card
                  </a>
                )}
              </div>

              <div className="bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-sm h-60 w-full rounded-lg">
                <span>AdSpace - 300x250</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-sm h-24 w-full my-4">
          <span>AdSpace - 728x90</span>
        </div>
      </div>
    </>
  );
};

export default JobDetailPage;