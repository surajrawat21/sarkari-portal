import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Plus, Edit, Trash2, X, Eye } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminJobsPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    organization: '',
    post_name: '',
    total_vacancies: '',
    category: 'state',
    state: '',
    department: '',
    eligibility: '',
    age_limit: '',
    application_start_date: '',
    application_end_date: '',
    exam_date: '',
    application_fee: '',
    selection_process: '',
    official_notification_url: '',
    apply_url: '',
    result_url: '',
    admit_card_url: '',
    status: 'upcoming',
    is_featured: false
  });

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    if (searchParams.get('action') === 'add') {
      setShowForm(true);
      setSearchParams({});
    }

    fetchJobs();
  }, [navigate]);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get(`${API}/jobs?limit=1000`);
      setJobs(response.data.jobs);
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');

    try {
      if (editingJob) {
        await axios.put(`${API}/admin/jobs/${editingJob.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Job updated successfully!');
      } else {
        await axios.post(`${API}/admin/jobs`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Job created successfully!');
      }

      resetForm();
      fetchJobs();
    } catch (error) {
      console.error('Failed to save job:', error);
      toast.error(error.response?.data?.error || 'Failed to save job');
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title || '',
      organization: job.organization || '',
      post_name: job.post_name || '',
      total_vacancies: job.total_vacancies || '',
      category: job.category || 'state',
      state: job.state || '',
      department: job.department || '',
      eligibility: job.eligibility || '',
      age_limit: job.age_limit || '',
      application_start_date: job.application_start_date?.split('T')[0] || '',
      application_end_date: job.application_end_date?.split('T')[0] || '',
      exam_date: job.exam_date?.split('T')[0] || '',
      application_fee: job.application_fee || '',
      selection_process: job.selection_process || '',
      official_notification_url: job.official_notification_url || '',
      apply_url: job.apply_url || '',
      result_url: job.result_url || '',
      admit_card_url: job.admit_card_url || '',
      status: job.status || 'upcoming',
      is_featured: job.is_featured || false
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;

    const token = localStorage.getItem('adminToken');
    try {
      await axios.delete(`${API}/admin/jobs/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Job deleted successfully!');
      fetchJobs();
    } catch (error) {
      console.error('Failed to delete job:', error);
      toast.error('Failed to delete job');
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingJob(null);
    setFormData({
      title: '',
      organization: '',
      post_name: '',
      total_vacancies: '',
      category: 'state',
      state: '',
      department: '',
      eligibility: '',
      age_limit: '',
      application_start_date: '',
      application_end_date: '',
      exam_date: '',
      application_fee: '',
      selection_process: '',
      official_notification_url: '',
      apply_url: '',
      result_url: '',
      admit_card_url: '',
      status: 'upcoming',
      is_featured: false
    });
  };

  return (
    <AdminLayout>
      <div data-testid="admin-jobs-page">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-heading text-3xl font-bold text-[#0F172A] uppercase">Manage Jobs</h2>
            <p className="text-slate-600 mt-1">{jobs.length} total jobs</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 bg-[#DC2626] text-white px-6 py-3 rounded-md hover:bg-[#DC2626]/90 transition-all font-medium"
            data-testid="add-new-job-button"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Job</span>
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-lg max-w-4xl w-full my-8" data-testid="job-form-modal">
              <div className="flex items-center justify-between p-6 border-b border-slate-200">
                <h3 className="font-heading text-2xl font-bold text-[#0F172A] uppercase">
                  {editingJob ? 'Edit Job' : 'Add New Job'}
                </h3>
                <button onClick={resetForm} className="text-slate-500 hover:text-slate-700">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Job Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      required
                      data-testid="input-title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Organization *</label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      required
                      data-testid="input-organization"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Post Name</label>
                    <input
                      type="text"
                      name="post_name"
                      value={formData.post_name}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-post-name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Total Vacancies</label>
                    <input
                      type="number"
                      name="total_vacancies"
                      value={formData.total_vacancies}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-vacancies"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      required
                      data-testid="input-category"
                    >
                      <option value="state">State Government</option>
                      <option value="central">Central Government</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-state"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Department</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-department"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Age Limit</label>
                    <input
                      type="text"
                      name="age_limit"
                      value={formData.age_limit}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      placeholder="e.g., 18-35 years"
                      data-testid="input-age-limit"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Application Start Date</label>
                    <input
                      type="date"
                      name="application_start_date"
                      value={formData.application_start_date}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-start-date"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Application End Date</label>
                    <input
                      type="date"
                      name="application_end_date"
                      value={formData.application_end_date}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-end-date"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Exam Date</label>
                    <input
                      type="date"
                      name="exam_date"
                      value={formData.exam_date}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-exam-date"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Application Fee</label>
                    <input
                      type="text"
                      name="application_fee"
                      value={formData.application_fee}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      placeholder="e.g., Rs. 500 (Gen), Rs. 250 (OBC/SC/ST)"
                      data-testid="input-fee"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Status *</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      required
                      data-testid="input-status"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="past">Past</option>
                      <option value="result_declared">Result Declared</option>
                    </select>
                  </div>

                  <div className="flex items-center">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        name="is_featured"
                        checked={formData.is_featured}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-[#DC2626] border-slate-300 rounded focus:ring-[#DC2626]"
                        data-testid="input-featured"
                      />
                      <span className="text-sm font-medium text-slate-700">Mark as Featured</span>
                    </label>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Eligibility</label>
                    <textarea
                      name="eligibility"
                      value={formData.eligibility}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-eligibility"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Selection Process</label>
                    <textarea
                      name="selection_process"
                      value={formData.selection_process}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-selection"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Apply URL *</label>
                    <input
                      type="url"
                      name="apply_url"
                      value={formData.apply_url}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      placeholder="https://example.com/apply"
                      required
                      data-testid="input-apply-url"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Official Notification URL</label>
                    <input
                      type="url"
                      name="official_notification_url"
                      value={formData.official_notification_url}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-notification-url"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Result URL</label>
                    <input
                      type="url"
                      name="result_url"
                      value={formData.result_url}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-result-url"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Admit Card URL</label>
                    <input
                      type="url"
                      name="admit_card_url"
                      value={formData.admit_card_url}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
                      data-testid="input-admit-card-url"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-2 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 transition-all"
                    data-testid="cancel-button"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#DC2626] text-white rounded-md hover:bg-[#DC2626]/90 transition-all font-medium"
                    data-testid="submit-button"
                  >
                    {editingJob ? 'Update Job' : 'Create Job'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F172A] mx-auto"></div>
            <p className="mt-4 text-slate-600">Loading jobs...</p>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Title</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Organization</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Category</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Views</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {jobs.map(job => (
                    <tr key={job.id} className="hover:bg-slate-50 transition-colors" data-testid={`job-row-${job.id}`}>
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{job.title}</div>
                        {job.is_featured && <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full mt-1 inline-block">Featured</span>}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{job.organization}</td>
                      <td className="px-6 py-4 text-sm text-slate-600 capitalize">{job.category}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          job.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                          job.status === 'ongoing' ? 'bg-green-100 text-green-700' :
                          job.status === 'past' ? 'bg-gray-100 text-gray-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {job.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{job.views || 0}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <a
                            href={`/jobs/${job.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 text-slate-500 hover:text-[#0F172A] transition-colors"
                            title="View"
                            data-testid={`view-job-${job.id}`}
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => handleEdit(job)}
                            className="p-2 text-slate-500 hover:text-blue-600 transition-colors"
                            title="Edit"
                            data-testid={`edit-job-${job.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(job.id)}
                            className="p-2 text-slate-500 hover:text-red-600 transition-colors"
                            title="Delete"
                            data-testid={`delete-job-${job.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminJobsPage;