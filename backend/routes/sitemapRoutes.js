const express = require('express');
const { generateSitemapXml } = require('../services/sitemapService');

const router = express.Router();

// GET /sitemap.xml
router.get('/sitemap.xml', async (req, res, next) => {
  try {
    const baseUrl = process.env.CLIENT_URL || `${req.protocol}://${req.get('host')}`;
    const xml = await generateSitemapXml(baseUrl);
    res.header('Content-Type', 'application/xml');
    return res.send(xml);
  } catch (error) {
    next(error);
  }
});

// GET /robots.txt
router.get('/robots.txt', (req, res) => {
  const baseUrl = process.env.CLIENT_URL || `${req.protocol}://${req.get('host')}`;
  const robots = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
  res.header('Content-Type', 'text/plain');
  return res.send(robots);
});

module.exports = router;
