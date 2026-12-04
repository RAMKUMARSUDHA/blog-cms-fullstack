const Post = require('../models/Post');
const Category = require('../models/Category');
const Author = require('../models/Author');

/**
 * Generate XML sitemap string
 * @param {string} baseUrl
 * @returns {Promise<string>}
 */
const generateSitemapXml = async (baseUrl) => {
  const cleanBase = baseUrl.replace(/\/$/, '');

  const [posts, categories, authors] = await Promise.all([
    Post.find({ status: 'published' }).select('slug updatedAt publishedAt').lean(),
    Category.find().select('slug updatedAt').lean(),
    Author.find().select('slug updatedAt').lean(),
  ]);

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  // Static core routes
  const staticUrls = [
    { loc: `${cleanBase}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${cleanBase}/blog`, priority: '0.9', changefreq: 'daily' },
  ];

  staticUrls.forEach((page) => {
    xml += `  <url>\n`;
    xml += `    <loc>${page.loc}</loc>\n`;
    xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += `  </url>\n`;
  });

  // Blog Posts
  posts.forEach((post) => {
    const lastMod = (post.updatedAt || post.publishedAt || new Date()).toISOString();
    xml += `  <url>\n`;
    xml += `    <loc>${cleanBase}/blog/${post.slug}</loc>\n`;
    xml += `    <lastmod>${lastMod}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.8</priority>\n`;
    xml += `  </url>\n`;
  });

  // Categories
  categories.forEach((cat) => {
    xml += `  <url>\n`;
    xml += `    <loc>${cleanBase}/category/${cat.slug}</loc>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.6</priority>\n`;
    xml += `  </url>\n`;
  });

  // Authors
  authors.forEach((auth) => {
    xml += `  <url>\n`;
    xml += `    <loc>${cleanBase}/author/${auth.slug}</loc>\n`;
    xml += `    <changefreq>monthly</changefreq>\n`;
    xml += `    <priority>0.5</priority>\n`;
    xml += `  </url>\n`;
  });

  xml += `</urlset>`;
  return xml;
};

module.exports = { generateSitemapXml };
