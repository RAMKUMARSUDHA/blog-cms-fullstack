import { Link } from 'react-router-dom';
import { Clock, Eye, Sparkles } from 'lucide-react';
import { formatDate, getImageUrl } from '../../utils/formatters';

export const FeaturedHero = ({ posts }) => {
  if (!posts || posts.length === 0) return null;

  const mainPost = posts[0];
  const sidePosts = posts.slice(1, 3);

  return (
    <section className="py-8 sm:py-12 border-b border-slate-200/80">
      <div className="flex items-center space-x-2 text-teal-600 font-semibold text-xs tracking-wider uppercase mb-6">
        <Sparkles className="w-4 h-4" />
        <span>Featured Stories</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Main Lead Story */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition group">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src={getImageUrl(mainPost.featuredImage)}
              alt={mainPost.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="eager"
            />
            {mainPost.category && (
              <Link
                to={`/category/${mainPost.category.slug}`}
                className="absolute top-4 left-4 bg-slate-900/85 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-teal-600 transition"
              >
                {mainPost.category.name}
              </Link>
            )}
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-4 text-xs text-slate-500 mb-3">
                <span>{formatDate(mainPost.publishedAt)}</span>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{mainPost.readingTime || 4} min read</span>
                </span>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{mainPost.views || 0} views</span>
                </span>
              </div>

              <Link to={`/blog/${mainPost.slug}`}>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug group-hover:text-teal-600 transition">
                  {mainPost.title}
                </h2>
              </Link>

              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed line-clamp-3">
                {mainPost.excerpt}
              </p>
            </div>

            {/* Author */}
            {mainPost.author && (
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center space-x-3">
                <Link to={`/author/${mainPost.author.slug}`}>
                  <img
                    src={getImageUrl(mainPost.author.profileImage)}
                    alt={mainPost.author.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100"
                  />
                </Link>
                <div>
                  <Link
                    to={`/author/${mainPost.author.slug}`}
                    className="text-sm font-bold text-slate-900 hover:text-teal-600 transition"
                  >
                    {mainPost.author.name}
                  </Link>
                  <p className="text-xs text-slate-400">Contributor</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Secondary Stories column */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {sidePosts.map((post) => (
            <div
              key={post._id}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row gap-5 group"
            >
              <div className="sm:w-40 aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                <img
                  src={getImageUrl(post.featuredImage)}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  {post.category && (
                    <Link
                      to={`/category/${post.category.slug}`}
                      className="text-teal-600 text-xs font-bold hover:underline mb-1.5 inline-block"
                    >
                      {post.category.name}
                    </Link>
                  )}
                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="font-bold text-base sm:text-lg text-slate-900 group-hover:text-teal-600 transition leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>
                </div>

                <div className="flex items-center space-x-3 text-xs text-slate-400 mt-3 pt-3 border-t border-slate-100">
                  <span>{formatDate(post.publishedAt)}</span>
                  <span>•</span>
                  <span>{post.readingTime || 3}m read</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
