import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Twitter, Github, Linkedin, Globe } from 'lucide-react';
import { authorService } from '../services/api';
import { SEO } from '../components/common/SEO';
import { PostGrid } from '../components/blog/PostGrid';
import { Pagination } from '../components/common/Pagination';
import { getImageUrl } from '../utils/formatters';

export const AuthorPage = () => {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [author, setAuthor] = useState(null);
  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, totalPosts: 0 });
  const [loading, setLoading] = useState(true);

  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    const fetchAuthorData = async () => {
      try {
        setLoading(true);
        const res = await authorService.getAuthorBySlug(slug, { page: currentPage, limit: 9 });
        if (res.success && res.data) {
          setAuthor(res.data.author);
          setPosts(res.data.posts);
          if (res.meta) setMeta(res.meta);
        }
      } catch (error) {
        console.error('Failed to load author:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthorData();
  }, [slug, currentPage]);

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <SEO
        title={author?.name ? `${author.name} | Contributor` : 'Author Profile'}
        description={author?.bio || `Read articles written by ${author?.name}.`}
        ogImage={author?.profileImage}
      />

      <div className="space-y-10">
        {/* Author Profile Banner */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-8">
          <img
            src={getImageUrl(author?.profileImage)}
            alt={author?.name}
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover ring-4 ring-slate-100 flex-shrink-0 shadow-sm"
          />

          <div className="flex-1 text-center sm:text-left">
            <Link
              to="/blog"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-teal-600 transition mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Articles</span>
            </Link>

            <span className="text-teal-600 font-bold text-xs uppercase tracking-wider block mb-1">
              Author Archive
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {author?.name || 'Author'}
            </h1>

            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
              {author?.bio || 'Author and regular contributor to KRONOS engineering publications.'}
            </p>

            {/* Social Links */}
            {author?.socialLinks && (
              <div className="flex items-center justify-center sm:justify-start space-x-3 mt-4 text-slate-500">
                {author.socialLinks.twitter && (
                  <a
                    href={author.socialLinks.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 transition"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                {author.socialLinks.github && (
                  <a
                    href={author.socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 transition"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {author.socialLinks.linkedin && (
                  <a
                    href={author.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 transition"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {author.socialLinks.website && (
                  <a
                    href={author.socialLinks.website}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 transition"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-slate-100 text-xs font-semibold text-slate-400">
              Published Articles: <span className="text-slate-900 font-bold">{meta.totalPosts}</span>
            </div>
          </div>
        </div>

        {/* Author Posts Grid */}
        <PostGrid
          posts={posts}
          loading={loading}
          emptyTitle="No articles found"
          emptyDesc="This author has not published any articles yet."
        />

        {/* Pagination */}
        <Pagination
          currentPage={meta.page}
          totalPages={meta.totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
};
