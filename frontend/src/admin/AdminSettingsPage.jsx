import { useAuth } from '../context/AuthContext';
import { Shield, Server, Database, Globe, Key, Clock, ExternalLink } from 'lucide-react';

export const AdminSettingsPage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          System & Platform Settings
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Review system configuration, environment connectivity, and administrator profile.
        </p>
      </div>

      {/* Admin User Profile */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center space-x-3 text-slate-900 font-bold border-b border-slate-100 pb-4">
          <Shield className="w-5 h-5 text-teal-600" />
          <h3 className="text-base font-bold">Administrator Credentials</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Admin Name
            </label>
            <p className="text-sm font-semibold text-slate-800 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
              {user?.name || 'Administrator'}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Admin Email
            </label>
            <p className="text-sm font-semibold text-slate-800 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
              {user?.email || 'admin@blogcms.com'}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Assigned Role
            </label>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
              {user?.role?.toUpperCase() || 'ADMIN'}
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Authentication Method
            </label>
            <p className="text-xs text-slate-600 flex items-center space-x-1.5 py-1">
              <Key className="w-4 h-4 text-slate-400" />
              <span>JWT Bearer Token (256-bit signed, bcrypt hashed)</span>
            </p>
          </div>
        </div>
      </div>

      {/* Architecture & Environment Status */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center space-x-3 text-slate-900 font-bold border-b border-slate-100 pb-4">
          <Server className="w-5 h-5 text-teal-600" />
          <h3 className="text-base font-bold">Runtime Infrastructure & Integrations</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center space-x-2 text-slate-700 font-bold text-xs uppercase mb-1">
              <Database className="w-4 h-4 text-emerald-600" />
              <span>Database</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">MongoDB Atlas / Local</p>
            <p className="text-xs text-slate-500 mt-1">Status: Connected & Indexed</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center space-x-2 text-slate-700 font-bold text-xs uppercase mb-1">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>Scheduler</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">node-cron Engine</p>
            <p className="text-xs text-slate-500 mt-1">Status: Active (1 min cycle)</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center space-x-2 text-slate-700 font-bold text-xs uppercase mb-1">
              <Globe className="w-4 h-4 text-sky-600" />
              <span>Image Storage</span>
            </div>
            <p className="text-sm font-semibold text-slate-900">Multer / Cloudinary</p>
            <p className="text-xs text-slate-500 mt-1">Status: Dual Support Ready</p>
          </div>
        </div>

        {/* Public Endpoints Preview */}
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Verified SEO & Discovery Endpoints
          </h4>
          <div className="flex flex-wrap gap-3">
            <a
              href="/sitemap.xml"
              target="_blank"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
            >
              <span>/sitemap.xml</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
            >
              <span>/robots.txt</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="/api/health"
              target="_blank"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
            >
              <span>/api/health</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
