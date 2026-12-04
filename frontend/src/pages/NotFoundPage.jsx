import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const NotFoundPage = () => {
  return (
    <>
      <SEO title="Page Not Found (404)" description="The page you requested could not be found." />
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <span className="text-7xl sm:text-9xl font-black text-slate-200 tracking-tighter">
          404
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 -mt-6 sm:-mt-8">
          Page Not Found
        </h1>
        <p className="text-slate-500 text-sm max-w-md mt-2 mb-8">
          The publication or resource you are looking for may have been moved, renamed, or is currently unpublished.
        </p>

        <div className="flex items-center space-x-3">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl shadow-sm transition"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold text-sm rounded-xl transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse Articles</span>
          </Link>
        </div>
      </div>
    </>
  );
};
