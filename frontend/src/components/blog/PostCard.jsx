import { Link } from 'react-router-dom';
import { Clock, Eye } from 'lucide-react';
import { formatDate, getImageUrl, formatNumber } from '../../utils/formatters';

export const PostCard = ({ post }) => {
  if (!post) return null;

  return (
    <article className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
      {/* Featured Image */}
      <Link to={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden bg-slate-100 block">
        <img
          src={getImageUrl(post.featuredImage)}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {post.category && (
          <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
            {post.category.name}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata */}
          <div className="flex items-center space-x-3 text-xs text-slate-400 mb-2.5">
            <span>{formatDate(post.publishedAt)}</span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{post.readingTime || 3} min</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <Eye className="w-3 h-3" />
              <span>{formatNumber(post.views || 0)}</span>
            </span>
          </div>

          {/* Title */}
          <Link to={`/blog/${post.slug}`}>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug group-hover:text-teal-600 transition line-clamp-2">
              {post.title}
            </h3>
          </Link>

          {/* Excerpt */}
          <p className="mt-2.5 text-slate-600 text-sm leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
        </div>

        {/* Author / Footer */}
        {post.author && (
          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
            <Link
              to={`/author/${post.author.slug}`}
              className="flex items-center space-x-2.5 group/author"
            >
              <img
                src={getImageUrl(post.author.profileImage)}
                alt={post.author.name}
                className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
              />
              <span className="text-xs font-semibold text-slate-700 group-hover/author:text-teal-600 transition">
                {post.author.name}
              </span>
            </Link>

            {post.tags && post.tags.length > 0 && (
              <span className="text-[11px] font-medium text-slate-400">
                #{post.tags[0].name}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
