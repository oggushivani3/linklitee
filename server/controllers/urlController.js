const { nanoid } = require('nanoid');
const Url = require('../models/Url');

// @desc    Shorten URL
// @route   POST /api/url/shorten
// @access  Public/Private
const shortenUrl = async (req, res) => {
  const { originalUrl, customAlias } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    new URL(originalUrl);
  } catch (error) {
    return res.status(400).json({ error: 'Invalid URL format' });
  }

  let shortCode;

  if (customAlias) {
    const existingAlias = await Url.findOne({ $or: [{ shortCode: customAlias }, { customAlias }] });
    if (existingAlias) {
      return res.status(400).json({ error: 'Custom alias already in use' });
    }
    shortCode = customAlias;
  } else {
    shortCode = nanoid(8);
  }

  const userId = req.user ? req.user._id : null;

  const urlData = await Url.create({
    originalUrl,
    shortCode,
    customAlias,
    userId
  });

  const shortUrl = `${req.protocol}://${req.get('host')}/${shortCode}`;

  res.status(201).json({
    success: true,
    shortUrl,
    shortCode,
    originalUrl: urlData.originalUrl
  });
};

// @desc    Redirect to original URL
// @route   GET /:shortCode
// @access  Public
const redirectUrl = async (req, res) => {
  const { shortCode } = req.params;

  const urlData = await Url.findOne({ shortCode });

  if (!urlData) {
    return res.status(404).json({ error: 'Short URL not found' });
  }

  // Analytics
  urlData.clicks++;
  urlData.clicksHistory.push({ ip: req.ip || 'unknown' });
  await urlData.save();

  res.redirect(urlData.originalUrl);
};

// @desc    Get user's URLs
// @route   GET /api/url
// @access  Private
const getUserUrls = async (req, res) => {
  const urls = await Url.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, urls });
};

// @desc    Get dashboard stats
// @route   GET /api/url/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  const urls = await Url.find({ userId: req.user._id });
  
  const totalLinks = urls.length;
  const totalClicks = urls.reduce((acc, url) => acc + url.clicks, 0);
  
  // Aggregate clicks by date for charting (simple implementation)
  const clicksByDate = {};
  urls.forEach(url => {
    url.clicksHistory.forEach(click => {
      const date = new Date(click.timestamp).toLocaleDateString();
      clicksByDate[date] = (clicksByDate[date] || 0) + 1;
    });
  });

  const chartData = Object.keys(clicksByDate).map(date => ({
    date,
    clicks: clicksByDate[date]
  })).slice(-7); // Last 7 days where there were clicks

  res.json({
    success: true,
    stats: {
      totalLinks,
      totalClicks,
      chartData
    }
  });
};

module.exports = {
  shortenUrl,
  redirectUrl,
  getUserUrls,
  getDashboardStats
};
