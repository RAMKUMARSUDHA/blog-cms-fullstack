const cron = require('node-cron');
const Post = require('../models/Post');

/**
 * Initialize node-cron background task for scheduled post publishing
 * Runs every minute to check if any scheduled post has reached its publish time
 */
const initScheduler = () => {
  cron.schedule('* * * * *', async () => {
    try {
      const now = new Date();
      // Find posts whose scheduled time is now or in the past, and status is 'scheduled'
      const duePosts = await Post.find({
        status: 'scheduled',
        scheduledAt: { $lte: now },
      });

      if (duePosts.length > 0) {
        console.log(`[Scheduler] Found ${duePosts.length} scheduled post(s) ready for publishing...`);

        for (const post of duePosts) {
          post.status = 'published';
          post.publishedAt = post.scheduledAt || now;
          post.scheduledAt = null;
          await post.save();
          console.log(`[Scheduler] Successfully published post: "${post.title}" (${post.slug})`);
        }
      }
    } catch (error) {
      console.error('[Scheduler] Error checking/publishing scheduled posts:', error.message);
    }
  });

  console.log('[Scheduler] Cron job initialized (checking every minute for scheduled posts)');
};

module.exports = { initScheduler };
