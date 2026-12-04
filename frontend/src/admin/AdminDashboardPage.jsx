import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  CheckCircle,
  Clock,
  FileEdit,
  Eye,
  PlusCircle,
  ExternalLink,
  FolderTree,
  Users,
} from 'lucide-react';
import { postService } from '../services/api';
import { StatCard } from '../components/admin/StatCard';
import { formatDate, formatNumber } from '../utils/formatters';
import { AdminHeader } from '../components/admin/AdminHeader';

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await postService.getDashboardStats();
        if (res.success && res.data) {
          setStats(res.data);
        }
      } catch (error) {
        console.error('Failed to load dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 rounded w-1/4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-slate-200 rounded-2xl" />
          ))}
        </div>
        <div className="h-64 bg-slate-200 rounded-2xl" />
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'published':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Published
          </span>
        );
      case 'scheduled':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            Scheduled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            Draft
          </span>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Bar with actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Editorial Overview
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            System performance metrics, publishing queues, and recent updates.
          </p>
        </div>

        <Link
          to="/admin/posts/new"
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-sm transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Write New Article</span>
        </Link>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Articles"
          value={stats?.totalPosts || 0}
          icon={FileText}
          color="teal"
          subtitle="All created entries"
        />
        <StatCard
          title="Published"
          value={stats?.publishedPosts || 0}
          icon={CheckCircle}
          color="blue"
          subtitle="Live on website"
        />
        <StatCard
          title="Scheduled Queue"
          value={stats?.scheduledPosts || 0}
          icon={Clock}
          color="amber"
          subtitle="Awaiting automated cron"
        />
        <StatCard
          title="Total Reader Views"
          value={formatNumber(stats?.totalViews || 0)}
          icon={Eye}
          color="purple"
          subtitle="Across all articles"
        />
      </div>

      {/* Secondary Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Categories</p>
            <p className="text-xl font-extrabold text-slate-900 mt-0.5">{stats?.totalCategories || 0}</p>
          </div>
          <FolderTree className="w-6 h-6 text-slate-400" />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Tags Indexed</p>
            <p className="text-xl font-extrabold text-slate-900 mt-0.5">{stats?.totalTags || 0}</p>
          </div>
          <FileText className="w-6 h-6 text-slate-400" />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Staff Authors</p>
            <p className="text-xl font-extrabold text-slate-900 mt-0.5">{stats?.totalAuthors || 0}</p>
          </div>
          <Users className="w-6 h-6 text-slate-400" />
        </div>
      </div>

      {/* Recent Posts Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Recent Publications</h3>
            <p className="text-xs text-slate-500">Most recently created and updated articles</p>
          </div>
          <Link
            to="/admin/posts"
            className="text-xs font-bold text-teal-600 hover:text-teal-700 transition"
          >
            View All ({stats?.totalPosts || 0}) →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase font-bold text-slate-400">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Views</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats?.recentPosts?.map((post) => (
                <tr key={post._id} className="hover:bg-slate-50/80 transition">
                  <td className="px-6 py-4 font-semibold text-slate-900 max-w-xs truncate">
                    {post.title}
                  </td>
                  <td className="px-6 py-4 text-xs">{post.author?.name || '—'}</td>
                  <td className="px-6 py-4 text-xs">{post.category?.name || '—'}</td>
                  <td className="px-6 py-4">{getStatusBadge(post.status)}</td>
                  <td className="px-6 py-4 text-xs font-mono">{post.views || 0}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link
                      to={`/admin/posts/edit/${post._id}`}
                      className="inline-flex p-1.5 text-slate-500 hover:text-teal-600 hover:bg-slate-100 rounded-lg transition"
                      title="Edit article"
                    >
                      <FileEdit className="w-4 h-4" />
                    </Link>
                    {post.status === 'published' && (
                      <Link
                        to={`/blog/${post.slug}`}
                        target="_blank"
                        className="inline-flex p-1.5 text-slate-500 hover:text-teal-600 hover:bg-slate-100 rounded-lg transition"
                        title="View live"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
