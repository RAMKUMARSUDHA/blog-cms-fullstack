import { Link } from 'react-router-dom';
import { formatDate, getImageUrl } from '../../utils/formatters';

export const RelatedPosts = ({ posts }) => {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="mt-14 pt-12 border-t border-slate-200">
      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-8">
        Related Reading
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post._id}
            className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition"
          >
            <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src={getImageUrl(post.featuredImage)}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </Link>
            <div className="p-4 sm:p-5">
              {post.category && (
                <span className="text-[11px] font-bold text-teal-600 uppercase tracking-wider block mb-1">
                  {post.category.name}
                </span>
              )}
              <Link to={`/blog/${post.slug}`}>
                <h4 className="font-bold text-base text-slate-900 group-hover:text-teal-600 transition leading-snug line-clamp-2">
                  {post.title}
                </h4>
              </Link>
              <div className="flex items-center space-x-2 text-xs text-slate-400 mt-3 pt-3 border-t border-slate-100">
                <span>{formatDate(post.publishedAt)}</span>
                <span>•</span>
                <span>{post.readingTime || 3} min</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
