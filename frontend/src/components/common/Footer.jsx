import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Rss, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-8 h-8 rounded-lg bg-teal-500 text-white flex items-center justify-center font-bold text-base">
                K
              </span>
              <span className="font-extrabold text-xl tracking-tight text-white">
                KRONOS
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              An editorial engineering journal providing deep dives into high-scale distributed architectures, AI agent workflows, and modern web development systems.
            </p>
            <div className="flex items-center space-x-3 pt-2 text-slate-400">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-800 hover:text-white hover:bg-slate-700 rounded-lg transition"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-800 hover:text-white hover:bg-slate-700 rounded-lg transition"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-slate-800 hover:text-white hover:bg-slate-700 rounded-lg transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="/sitemap.xml"
                target="_blank"
                className="p-2 bg-slate-800 hover:text-white hover:bg-slate-700 rounded-lg transition"
                aria-label="RSS / Sitemap"
              >
                <Rss className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition">
                  All Articles
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-white transition">
                  Search & Filter
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  className="inline-flex items-center space-x-1 hover:text-white transition"
                >
                  <span>Sitemap XML</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Featured Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Topics
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/category/engineering-architecture" className="hover:text-white transition">
                  Engineering & Architecture
                </Link>
              </li>
              <li>
                <Link to="/category/artificial-intelligence" className="hover:text-white transition">
                  Artificial Intelligence
                </Link>
              </li>
              <li>
                <Link to="/category/cloud-devops" className="hover:text-white transition">
                  Cloud & DevOps
                </Link>
              </li>
              <li>
                <Link to="/category/web-development" className="hover:text-white transition">
                  Web Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Management / System */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Editorial CMS
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/admin/login" className="hover:text-teal-400 transition font-medium">
                  Admin Portal
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-teal-400 transition">
                  Dashboard
                </Link>
              </li>
              <li>
                <span className="text-xs text-slate-500 block pt-2">
                  Built with MERN Stack: MongoDB, Express, React & Node.js
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} KRONOS Editorial Platform. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Production Full-Stack MERN Architecture</p>
        </div>
      </div>
    </footer>
  );
};
