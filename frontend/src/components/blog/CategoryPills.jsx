import { Link } from 'react-router-dom';

export const CategoryPills = ({ categories, activeCategory = null }) => {
  if (!categories || categories.length === 0) return null;

  return (
    <div className="flex items-center space-x-2 overflow-x-auto py-2 scrollbar-none">
      <Link
        to="/blog"
        className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
          activeCategory === null
            ? 'bg-slate-900 text-white shadow-sm'
            : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
        }`}
      >
        All Topics
      </Link>
      {categories.map((cat) => {
        const isActive = activeCategory === cat.slug;
        return (
          <Link
            key={cat._id}
            to={`/category/${cat.slug}`}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center space-x-1.5 ${
              isActive
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-500 hover:text-teal-600'
            }`}
          >
            <span>{cat.name}</span>
            {cat.postCount !== undefined && (
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-teal-700 text-teal-100' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {cat.postCount}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
};
