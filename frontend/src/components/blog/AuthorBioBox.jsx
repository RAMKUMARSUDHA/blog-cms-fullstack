import { Link } from 'react-router-dom';
import { Twitter, Github, Linkedin, Globe } from 'lucide-react';
import { getImageUrl } from '../../utils/formatters';

export const AuthorBioBox = ({ author }) => {
  if (!author) return null;

  return (
    <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 my-10">
      <Link to={`/author/${author.slug}`} className="flex-shrink-0">
        <img
          src={getImageUrl(author.profileImage)}
          alt={author.name}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-white shadow-sm"
        />
      </Link>

      <div className="flex-1 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-teal-600 uppercase">
              Written by
            </span>
            <Link to={`/author/${author.slug}`}>
              <h4 className="text-lg font-bold text-slate-900 hover:text-teal-600 transition">
                {author.name}
              </h4>
            </Link>
          </div>

          {/* Social icons */}
          {author.socialLinks && (
            <div className="flex items-center justify-center sm:justify-start space-x-2 pt-1 text-slate-500">
              {author.socialLinks.twitter && (
                <a
                  href={author.socialLinks.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 hover:text-slate-900 transition"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              {author.socialLinks.github && (
                <a
                  href={author.socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 hover:text-slate-900 transition"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {author.socialLinks.linkedin && (
                <a
                  href={author.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 hover:text-slate-900 transition"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {author.socialLinks.website && (
                <a
                  href={author.socialLinks.website}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 hover:text-slate-900 transition"
                  aria-label="Website"
                >
                  <Globe className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>

        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
          {author.bio || 'Staff engineer and columnist at KRONOS.'}
        </p>
      </div>
    </div>
  );
};
