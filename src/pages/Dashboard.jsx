import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link2, MousePointerClick, LogOut, Copy, ExternalLink } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    if (!userInfo) {
      // No authentication flow, redirect to home page
      navigate('/');
      return;
    }

    const fetchData = async () => {
      try {
        const [statsRes, urlsRes] = await Promise.all([
          api.get('/url/stats'),
          api.get('/url')
        ]);
        setStats(statsRes.data.stats);
        setUrls(urlsRes.data.urls);
      } catch (err) {
        // If unauthorized, just clear user info and go home
        if (err.response?.status === 401) {
          localStorage.removeItem('userInfo');
          navigate('/');
        }
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Simple toast could be added here
  };

  if (loading) {
    return <div className="min-h-screen pt-24 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen pt-24 bg-slate-50 dark:bg-slate-900 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-slate-500">Welcome back, {userInfo?.name}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-primary/10 text-primary">
              <Link2 className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium mb-1">Total Links</p>
              <h3 className="text-3xl font-bold">{stats?.totalLinks || 0}</h3>
            </div>
          </div>
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-accent/10 text-accent">
              <MousePointerClick className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium mb-1">Total Clicks</p>
              <h3 className="text-3xl font-bold">{stats?.totalClicks || 0}</h3>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 mb-8 h-96">
          <h3 className="text-xl font-bold mb-6">Click Activity (Last 7 Days)</h3>
          {stats?.chartData?.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff' }}
                />
                <Line type="monotone" dataKey="clicks" stroke="#6C63FF" strokeWidth={3} dot={{ r: 6, fill: '#6C63FF' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-500">No data available yet</div>
          )}
        </div>

        {/* Link History */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-xl font-bold mb-6">Your Links</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="pb-3 font-medium text-slate-500">Original URL</th>
                  <th className="pb-3 font-medium text-slate-500">Short Link</th>
                  <th className="pb-3 font-medium text-slate-500">Clicks</th>
                  <th className="pb-3 font-medium text-slate-500">Date</th>
                  <th className="pb-3 font-medium text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {urls.map((url) => {
                  const shortUrl = `${import.meta.env.VITE_API_URL.replace('/api', '')}/${url.shortCode}`;
                  return (
                    <tr key={url._id} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="py-4 pr-4">
                        <p className="truncate max-w-xs" title={url.originalUrl}>{url.originalUrl}</p>
                      </td>
                      <td className="py-4 pr-4">
                        <a href={shortUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                          {url.customAlias || url.shortCode}
                        </a>
                      </td>
                      <td className="py-4 pr-4">{url.clicks}</td>
                      <td className="py-4 pr-4">{new Date(url.createdAt).toLocaleDateString()}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => copyToClipboard(shortUrl)} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">
                            <Copy className="w-4 h-4" />
                          </button>
                          <a href={shortUrl} target="_blank" rel="noreferrer" className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {urls.length === 0 && (
              <div className="text-center py-8 text-slate-500">You haven't created any links yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
