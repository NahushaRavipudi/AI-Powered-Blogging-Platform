const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, index: true, required: true, unique: true },
  content: { type: String }, // markdown
  excerpt: { type: String },
  tags: [String],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  analytics: {
    views: { type: Number, default: 0 }
  },
  published: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Post', PostSchema);