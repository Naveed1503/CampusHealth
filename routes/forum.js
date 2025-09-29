const express = require('express');
const { body, validationResult } = require('express-validator');
const ForumPost = require('../models/ForumPost');
const { auth, peerSupporterAuth } = require('../middleware/auth');

const router = express.Router();

// Get all forum posts with filtering
router.get('/posts', auth, async (req, res) => {
  try {
    const {
      category,
      language = 'en',
      search,
      page = 1,
      limit = 10,
      sortBy = 'lastActivity',
      sortOrder = 'desc'
    } = req.query;

    const query = { status: 'active' };
    
    if (category) {
      query.category = category;
    }
    if (language) {
      query.language = language;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const posts = await ForumPost.find(query)
      .populate('authorId', 'firstName lastName department yearOfStudy')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await ForumPost.countDocuments(query);

    res.json({
      posts,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get forum posts error:', error);
    res.status(500).json({ message: 'Failed to get forum posts' });
  }
});

// Get specific forum post
router.get('/posts/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const post = await ForumPost.findById(id)
      .populate('authorId', 'firstName lastName department yearOfStudy')
      .populate('comments.authorId', 'firstName lastName department yearOfStudy');
    
    if (!post || post.status !== 'active') {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Increment view count
    await post.incrementView();

    res.json({ post });
  } catch (error) {
    console.error('Get forum post error:', error);
    res.status(500).json({ message: 'Failed to get forum post' });
  }
});

// Create new forum post
router.post('/posts', auth, [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('category').isIn(['general', 'anxiety', 'depression', 'stress', 'relationships', 'academic', 'coping-tips', 'success-stories', 'questions'])
    .withMessage('Invalid category')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      title,
      content,
      category,
      tags = [],
      isAnonymous = false,
      language = 'en',
      culturalContext = 'universal'
    } = req.body;

    const post = new ForumPost({
      authorId: req.user._id,
      title,
      content,
      category,
      tags,
      isAnonymous,
      language,
      culturalContext
    });

    await post.save();

    res.status(201).json({
      message: 'Post created successfully',
      post
    });
  } catch (error) {
    console.error('Create forum post error:', error);
    res.status(500).json({ message: 'Failed to create forum post' });
  }
});

// Update forum post
router.put('/posts/:id', auth, [
  body('title').optional().notEmpty().withMessage('Title cannot be empty'),
  body('content').optional().notEmpty().withMessage('Content cannot be empty')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const updates = req.body;

    const post = await ForumPost.findOne({
      _id: id,
      authorId: req.user._id,
      status: 'active'
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found or you cannot edit this post' });
    }

    Object.keys(updates).forEach(key => {
      if (['title', 'content', 'tags'].includes(key)) {
        post[key] = updates[key];
      }
    });

    await post.save();

    res.json({
      message: 'Post updated successfully',
      post
    });
  } catch (error) {
    console.error('Update forum post error:', error);
    res.status(500).json({ message: 'Failed to update forum post' });
  }
});

// Delete forum post
router.delete('/posts/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const post = await ForumPost.findOne({
      _id: id,
      authorId: req.user._id
    });

    if (!post) {
      return res.status(404).json({ message: 'Post not found or you cannot delete this post' });
    }

    post.status = 'deleted';
    await post.save();

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete forum post error:', error);
    res.status(500).json({ message: 'Failed to delete forum post' });
  }
});

// Like a forum post
router.post('/posts/:id/like', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const post = await ForumPost.findById(id);
    
    if (!post || post.status !== 'active') {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.addLike(req.user._id);

    res.json({ 
      message: 'Post liked successfully',
      likeCount: post.likes.length
    });
  } catch (error) {
    console.error('Like forum post error:', error);
    res.status(500).json({ message: 'Failed to like forum post' });
  }
});

// Unlike a forum post
router.delete('/posts/:id/like', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const post = await ForumPost.findById(id);
    
    if (!post || post.status !== 'active') {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.removeLike(req.user._id);

    res.json({ 
      message: 'Post unliked successfully',
      likeCount: post.likes.length
    });
  } catch (error) {
    console.error('Unlike forum post error:', error);
    res.status(500).json({ message: 'Failed to unlike forum post' });
  }
});

// Add comment to forum post
router.post('/posts/:id/comments', auth, [
  body('content').notEmpty().withMessage('Comment content is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { content, isAnonymous = false } = req.body;

    const post = await ForumPost.findById(id);
    
    if (!post || post.status !== 'active') {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.isLocked) {
      return res.status(400).json({ message: 'This post is locked and cannot receive new comments' });
    }

    const comment = {
      authorId: req.user._id,
      content,
      isAnonymous
    };

    await post.addComment(comment);

    res.json({ 
      message: 'Comment added successfully',
      comment
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ message: 'Failed to add comment' });
  }
});

// Report a forum post
router.post('/posts/:id/report', auth, [
  body('reason').notEmpty().withMessage('Report reason is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { reason } = req.body;

    const post = await ForumPost.findById(id);
    
    if (!post || post.status !== 'active') {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.reportPost(req.user._id, reason);

    res.json({ message: 'Post reported successfully' });
  } catch (error) {
    console.error('Report forum post error:', error);
    res.status(500).json({ message: 'Failed to report forum post' });
  }
});

// Get forum categories
router.get('/categories/list', auth, async (req, res) => {
  try {
    const categories = [
      {
        id: 'general',
        name: 'General Discussion',
        description: 'General mental health discussions',
        icon: 'general-icon',
        color: '#6C7CE7'
      },
      {
        id: 'anxiety',
        name: 'Anxiety Support',
        description: 'Share experiences and support for anxiety',
        icon: 'anxiety-icon',
        color: '#FF6B6B'
      },
      {
        id: 'depression',
        name: 'Depression Support',
        description: 'Support and understanding for depression',
        icon: 'depression-icon',
        color: '#4ECDC4'
      },
      {
        id: 'stress',
        name: 'Stress Management',
        description: 'Coping with academic and life stress',
        icon: 'stress-icon',
        color: '#45B7D1'
      },
      {
        id: 'relationships',
        name: 'Relationships',
        description: 'Building and maintaining healthy relationships',
        icon: 'relationships-icon',
        color: '#DDA0DD'
      },
      {
        id: 'academic',
        name: 'Academic Support',
        description: 'Study stress and academic challenges',
        icon: 'academic-icon',
        color: '#98D8C8'
      },
      {
        id: 'coping-tips',
        name: 'Coping Tips',
        description: 'Share and discover coping strategies',
        icon: 'coping-icon',
        color: '#FFEAA7'
      },
      {
        id: 'success-stories',
        name: 'Success Stories',
        description: 'Share your recovery and growth stories',
        icon: 'success-icon',
        color: '#96CEB4'
      },
      {
        id: 'questions',
        name: 'Questions & Advice',
        description: 'Ask questions and seek advice',
        icon: 'question-icon',
        color: '#F7DC6F'
      }
    ];

    res.json({ categories });
  } catch (error) {
    console.error('Get forum categories error:', error);
    res.status(500).json({ message: 'Failed to get forum categories' });
  }
});

// Get trending posts
router.get('/trending/posts', auth, async (req, res) => {
  try {
    const { language = 'en', timeframe = 'week' } = req.query;

    let dateFilter;
    switch (timeframe) {
      case 'day':
        dateFilter = moment().subtract(1, 'day');
        break;
      case 'week':
        dateFilter = moment().subtract(1, 'week');
        break;
      case 'month':
        dateFilter = moment().subtract(1, 'month');
        break;
      default:
        dateFilter = moment().subtract(1, 'week');
    }

    const trendingPosts = await ForumPost.find({
      status: 'active',
      language,
      createdAt: { $gte: dateFilter.toDate() }
    })
    .populate('authorId', 'firstName lastName department')
    .sort({ views: -1, likes: -1 })
    .limit(10);

    res.json({ trendingPosts });
  } catch (error) {
    console.error('Get trending posts error:', error);
    res.status(500).json({ message: 'Failed to get trending posts' });
  }
});

// Peer supporter routes
// Get posts requiring moderation
router.get('/moderation/pending', peerSupporterAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const posts = await ForumPost.find({
      status: 'under-review',
      escalationLevel: { $in: ['peer-review', 'moderator-review'] }
    })
    .populate('authorId', 'firstName lastName department')
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);

    const total = await ForumPost.countDocuments({
      status: 'under-review',
      escalationLevel: { $in: ['peer-review', 'moderator-review'] }
    });

    res.json({
      posts,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get pending moderation error:', error);
    res.status(500).json({ message: 'Failed to get pending moderation' });
  }
});

// Moderate a post
router.put('/posts/:id/moderate', peerSupporterAuth, [
  body('action').isIn(['approve', 'reject', 'escalate']).withMessage('Invalid moderation action'),
  body('notes').optional().isString()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { action, notes } = req.body;

    const post = await ForumPost.findById(id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    switch (action) {
      case 'approve':
        post.status = 'active';
        post.isApproved = true;
        post.approvedBy = req.user._id;
        post.approvedAt = new Date();
        break;
      case 'reject':
        post.status = 'hidden';
        post.isApproved = false;
        break;
      case 'escalate':
        post.escalationLevel = 'counselor-review';
        break;
    }

    if (notes) {
      post.moderatorNotes = notes;
    }

    post.isModerated = true;
    await post.save();

    res.json({ 
      message: `Post ${action}d successfully`,
      post: {
        id: post._id,
        status: post.status,
        escalationLevel: post.escalationLevel
      }
    });
  } catch (error) {
    console.error('Moderate post error:', error);
    res.status(500).json({ message: 'Failed to moderate post' });
  }
});

// Get forum analytics
router.get('/analytics/overview', peerSupporterAuth, async (req, res) => {
  try {
    const { timeframe = 'month' } = req.query;

    let dateFilter;
    switch (timeframe) {
      case 'day':
        dateFilter = moment().subtract(1, 'day');
        break;
      case 'week':
        dateFilter = moment().subtract(1, 'week');
        break;
      case 'month':
        dateFilter = moment().subtract(1, 'month');
        break;
      case 'year':
        dateFilter = moment().subtract(1, 'year');
        break;
      default:
        dateFilter = moment().subtract(1, 'month');
    }

    const totalPosts = await ForumPost.countDocuments({ status: 'active' });
    const totalComments = await ForumPost.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: null, total: { $sum: { $size: '$comments' } } } }
    ]);

    const categoryStats = await ForumPost.aggregate([
      { $match: { status: 'active' } },
      { $group: { 
        _id: '$category', 
        count: { $sum: 1 },
        totalViews: { $sum: '$views' },
        totalLikes: { $sum: { $size: '$likes' } }
      }},
      { $sort: { count: -1 } }
    ]);

    const languageStats = await ForumPost.aggregate([
      { $match: { status: 'active' } },
      { $group: { 
        _id: '$language', 
        count: { $sum: 1 },
        totalViews: { $sum: '$views' }
      }},
      { $sort: { count: -1 } }
    ]);

    const recentActivity = await ForumPost.find({
      status: 'active',
      createdAt: { $gte: dateFilter.toDate() }
    })
    .populate('authorId', 'firstName lastName')
    .sort({ createdAt: -1 })
    .limit(10)
    .select('title category createdAt authorId');

    res.json({
      totalPosts,
      totalComments: totalComments[0]?.total || 0,
      categoryStats,
      languageStats,
      recentActivity,
      timeframe
    });
  } catch (error) {
    console.error('Get forum analytics error:', error);
    res.status(500).json({ message: 'Failed to get forum analytics' });
  }
});

module.exports = router;
