import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Eye, Calendar, ArrowLeft, ArrowRight, Tag as TagIcon } from 'lucide-react';
import { postService } from '../services/api';
import { SEO } from '../components/common/SEO';
import { SocialShare } from '../components/blog/SocialShare';
import { AuthorBioBox } from '../components/blog/AuthorBioBox';
import { RelatedPosts } from '../components/blog/RelatedPosts';
import { formatDate, getImageUrl, formatNumber } from '../utils/formatters';

export const BlogDetailPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [navigation, setNavigation] = useState({ previous: null, next: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticleData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [postRes, relRes, navRes] = await Promise.all([
          postService.getBySlug(slug),
          postService.getRelated(slug),
          postService.getNavigation(slug),
        ]);

        if (postRes.success && postRes.data) {
          setPost(postRes.data);
        } else {
          setError('Article not found');
        }

        if (relRes.success) setRelated(relRes.data);
        if (navRes.success) setNavigation(navRes.data);
      } catch (err) {
        setError(err.message || 'Failed to load article');
      } finally {
        setLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    fetchArticleData();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-12 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200 rounded w-1/3" />
        <div className="h-14 bg-slate-200 rounded w-full" />
        <div className="h-6 bg-slate-200 rounded w-2/3" />
        <div className="h-96 bg-slate-200 rounded-3xl w-full" />
        <div className="space-y-4 pt-6">
          <div className="h-4 bg-slate-200 rounded w-full" />
          <div className="h-4 bg-slate-200 rounded w-full" />
          <div className="h-4 bg-slate-200 rounded w-4/5" />
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Article Not Found</h2>
        <p className="text-slate-500 mb-6">
          {error || "The article you're looking for doesn't exist or is currently unpublished."}
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Articles</span>
        </Link>
      </div>
    );
  }

  // Schema.org Article JSON-LD
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.featuredImage ? [post.featuredImage] : [],
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'KRONOS Editorial Staff',
    },
    publisher: {
      '@type': 'Organization',
      name: 'KRONOS Editorial',
      logo: {
        '@type': 'ImageObject',
        url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=80',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': typeof window !== 'undefined' ? window.location.href : '',
    },
  };

  return (
    <>
      <SEO
        title={post.seoTitle || post.title}
        description={post.seoDescription || post.excerpt}
        ogImage={post.featuredImage}
        ogType="article"
        schemaData={articleSchema}
      />

      <article className="max-w-4xl mx-auto py-4 sm:py-8">
        {/* Breadcrumb / Category */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-4">
          <Link to="/" className="hover:text-teal-600 transition">
            Home
          </Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-teal-600 transition">
            Articles
          </Link>
          {post.category && (
            <>
              <span>/</span>
              <Link
                to={`/category/${post.category.slug}`}
                className="text-teal-600 hover:underline uppercase tracking-wider"
              >
                {post.category.name}
              </Link>
            </>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-tight">
          {post.title}
        </h1>

        {/* Excerpt Lead */}
        <p className="mt-4 text-lg sm:text-xl text-slate-600 leading-relaxed font-serif">
          {post.excerpt}
        </p>

        {/* Metadata Header & Author info */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 my-6 border-y border-slate-200">
          {post.author && (
            <div className="flex items-center space-x-3">
              <Link to={`/author/${post.author.slug}`}>
                <img
                  src={getImageUrl(post.author.profileImage)}
                  alt={post.author.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-slate-100"
                />
              </Link>
              <div>
                <Link
                  to={`/author/${post.author.slug}`}
                  className="text-sm font-bold text-slate-900 hover:text-teal-600 transition"
                >
                  {post.author.name}
                </Link>
                <div className="flex items-center space-x-3 text-xs text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatDate(post.publishedAt)}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readingTime || 4} min read</span>
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl">
            <Eye className="w-3.5 h-3.5 text-teal-600" />
            <span>{formatNumber(post.views || 0)} views</span>
          </div>
        </div>

        {/* Featured Image */}
        {post.featuredImage && (
          <div className="aspect-[16/9] rounded-3xl overflow-hidden bg-slate-100 shadow-md mb-10">
            <img
              src={getImageUrl(post.featuredImage)}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Article Body HTML Content */}
        <div
          className="prose prose-slate prose-lg max-w-none text-slate-800 leading-relaxed font-normal"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-8 mt-10 border-t border-slate-200">
            <TagIcon className="w-4 h-4 text-slate-400 mr-1" />
            {post.tags.map((tag) => (
              <span
                key={tag._id}
                className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Social Share Controls */}
        <SocialShare title={post.title} />

        {/* Author Bio Box */}
        <AuthorBioBox author={post.author} />

        {/* Previous and Next Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-10 pt-6 border-t border-slate-200">
          {navigation.previous ? (
            <Link
              to={`/blog/${navigation.previous.slug}`}
              className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-teal-500 hover:shadow-sm transition group"
            >
              <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-400 group-hover:text-teal-600 transition mb-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>PREVIOUS ARTICLE</span>
              </div>
              <h4 className="font-bold text-slate-900 group-hover:text-teal-600 transition line-clamp-1 text-sm sm:text-base">
                {navigation.previous.title}
              </h4>
            </Link>
          ) : (
            <div className="p-5 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-400 flex items-center justify-center">
              Beginning of articles
            </div>
          )}

          {navigation.next ? (
            <Link
              to={`/blog/${navigation.next.slug}`}
              className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-teal-500 hover:shadow-sm transition text-right group"
            >
              <div className="flex items-center justify-end space-x-1.5 text-xs font-bold text-slate-400 group-hover:text-teal-600 transition mb-1">
                <span>NEXT ARTICLE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <h4 className="font-bold text-slate-900 group-hover:text-teal-600 transition line-clamp-1 text-sm sm:text-base">
                {navigation.next.title}
              </h4>
            </Link>
          ) : (
            <div className="p-5 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-400 flex items-center justify-center">
              Latest published article
            </div>
          )}
        </div>

        {/* Related Posts */}
        <RelatedPosts posts={related} />
      </article>
    </>
  );
};
