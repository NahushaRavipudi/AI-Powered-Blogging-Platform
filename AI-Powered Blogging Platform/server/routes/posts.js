const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const auth = require('../middleware/auth');
const slugify = require('slugify');

// List
router.get('/', async (req, res) => {
  const posts = await Post.find({ published: true }).sort({ createdAt: -1 }).limit(50);
  res.json(posts);
});

// Create (protected)
router.post('/', auth, async (req, res) => {
  const { title, content, tags, excerpt, seo } = req.body;
  const slug = slugify(title || Date.now().toString(), { lower: true, strict: true });
  try {
    const post = await Post.create({
      title, content, tags, excerpt, seo, slug, author: req.user._id
    });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read
router.get('/:slug', async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) return res.status(404).json({ error: 'Not found' });
  // increment view count
  post.analytics.views = (post.analytics.views || 0) + 1;
  await post.save();
  res.json(post);
});

// Update
router.put('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Not found' });
  if (!post.author.equals(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  Object.assign(post, req.body);
  await post.save();
  res.json(post);
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Not found' });
  if (!post.author.equals(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  await post.remove();
  res.json({ ok: true });
});

module.exports = router;