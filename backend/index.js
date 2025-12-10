import express from 'express';
import cors from 'cors';
import { Sequelize, DataTypes } from 'sequelize';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  upload,
  processImage,
  deleteImage,
  getImageUrl,
  getThumbnailUrl,
} from './services/imageService.js';
import { AnalyticsService, setModels } from './services/analyticsService.js';
import { NotificationService } from './services/notificationService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

import { config } from './config.js';

// Database configuration
const sequelize = new Sequelize(
  config.database.name,
  config.database.user,
  config.database.password,
  {
    host: config.database.host,
    port: config.database.port,
    dialect: 'postgres',
    logging: config.server.env === 'development',
  }
);

// JWT secret
const JWT_SECRET = config.jwt.secret;

// Database Models
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('admin', 'author', 'user'),
    defaultValue: 'user',
  },
});

const Tenant = sequelize.define('Tenant', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  subdomain: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  description: DataTypes.TEXT,
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

const Post = sequelize.define('Post', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  excerpt: DataTypes.TEXT,
  featuredImage: DataTypes.STRING,
  imageAlt: DataTypes.STRING,
  status: {
    type: DataTypes.ENUM('draft', 'published'),
    defaultValue: 'draft',
  },
  publishedAt: DataTypes.DATE,
  viewCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  readTime: DataTypes.INTEGER,
});

const Comment = sequelize.define('Comment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  isApproved: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

// Associations
Tenant.hasMany(User);
User.belongsTo(Tenant);

Tenant.hasMany(Post);
Post.belongsTo(Tenant);

User.hasMany(Post);
Post.belongsTo(User);

Post.hasMany(Comment);
Comment.belongsTo(Post);

User.hasMany(Comment);
Comment.belongsTo(User);

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Database sync and seed
sequelize.sync({ force: false }).then(async () => {
  console.log('Database synced');

  // Check if default tenant exists, create if not
  let defaultTenant = await Tenant.findOne({ where: { subdomain: 'default' } });
  if (!defaultTenant) {
    defaultTenant = await Tenant.create({
      name: 'Default Blog',
      subdomain: 'default',
      description: 'Default tenant for the platform',
    });
    console.log('Default tenant created');
  }

  // Check if admin user exists, create if not
  const existingAdmin = await User.findOne({
    where: { email: 'admin@example.com' },
  });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
      TenantId: defaultTenant.id,
    });
    console.log('Admin user created');
  }

  console.log('Database setup complete');
});

// Routes

// Authentication routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password, tenantId } = req.body;

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      TenantId: tenantId,
    });

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
        tenantId: user.TenantId,
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: { id: user.id, username, email, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email },
      include: [Tenant],
    });

    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid password' });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
        tenantId: user.TenantId,
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        tenant: user.Tenant,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Tenant routes
app.get('/api/tenants', async (req, res) => {
  try {
    const tenants = await Tenant.findAll({ where: { isActive: true } });
    res.json(tenants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/tenants', authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const tenant = await Tenant.create(req.body);
    res.json(tenant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Post routes
app.get('/api/tenants/:tenantId/posts', async (req, res) => {
  try {
    const { tenantId } = req.params;
    const { status = 'published' } = req.query;

    const posts = await Post.findAll({
      where: {
        TenantId: tenantId,
        status: status === 'all' ? undefined : status,
      },
      include: [
        { model: User, attributes: ['username'] },
        { model: Comment, where: { isApproved: true }, required: false },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/tenants/:tenantId/posts/:postId', async (req, res) => {
  try {
    const { tenantId, postId } = req.params;

    const post = await Post.findOne({
      where: { id: postId, TenantId: tenantId },
      include: [
        { model: User, attributes: ['username'] },
        {
          model: Comment,
          where: { isApproved: true },
          include: [{ model: User, attributes: ['username'] }],
        },
      ],
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post(
  '/api/tenants/:tenantId/posts',
  authenticateToken,
  async (req, res) => {
    try {
      const { tenantId } = req.params;
      const { title, content, excerpt, status } = req.body;

      if (req.user.TenantId !== parseInt(tenantId)) {
        return res.status(403).json({ error: 'Access denied to this tenant' });
      }

      const post = await Post.create({
        title,
        content,
        excerpt,
        status,
        publishedAt: status === 'published' ? new Date() : null,
        UserId: req.user.userId,
        TenantId: tenantId,
      });

      res.json(post);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

app.put(
  '/api/tenants/:tenantId/posts/:postId',
  authenticateToken,
  async (req, res) => {
    try {
      const { tenantId, postId } = req.params;
      const { title, content, excerpt, status } = req.body;

      const post = await Post.findOne({
        where: { id: postId, TenantId: tenantId },
      });

      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      if (req.user.userId !== post.UserId && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
      }

      await post.update({
        title,
        content,
        excerpt,
        status,
        publishedAt: status === 'published' ? new Date() : null,
      });

      res.json(post);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

app.delete(
  '/api/tenants/:tenantId/posts/:postId',
  authenticateToken,
  async (req, res) => {
    try {
      const { tenantId, postId } = req.params;

      const post = await Post.findOne({
        where: { id: postId, TenantId: tenantId },
      });

      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      if (req.user.userId !== post.UserId && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
      }

      await post.destroy();
      res.json({ message: 'Post deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Comment routes
app.post('/api/tenants/:tenantId/posts/:postId/comments', async (req, res) => {
  try {
    const { tenantId, postId } = req.params;
    const { content, authorName, authorEmail } = req.body;

    const comment = await Comment.create({
      content,
      authorName,
      authorEmail,
      PostId: postId,
      UserId: req.user?.userId || null,
    });

    // Get post author for notification
    const post = await Post.findByPk(postId);
    if (post && post.UserId) {
      await notificationService.notifyCommentAdded(
        postId,
        comment,
        post.UserId,
        tenantId
      );
    }

    res.json(comment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put(
  '/api/tenants/:tenantId/posts/:postId/comments/:commentId/approve',
  authenticateToken,
  async (req, res) => {
    try {
      const { commentId } = req.params;

      if (req.user.role !== 'admin' && req.user.role !== 'author') {
        return res.status(403).json({ error: 'Access denied' });
      }

      const comment = await Comment.findByPk(commentId);
      if (!comment) {
        return res.status(404).json({ error: 'Comment not found' });
      }

      await comment.update({ isApproved: true });
      res.json(comment);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Image upload routes
app.post(
  '/api/upload/image',
  authenticateToken,
  upload.single('image'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No image file provided' });
      }

      // Process the uploaded image
      const processedImage = await processImage(req.file.path, {
        width: 800,
        height: 600,
        quality: 80,
      });

      // Calculate read time based on content length (rough estimate)
      const readTime = Math.ceil(
        req.body.content ? req.body.content.length / 200 : 3
      );

      res.json({
        success: true,
        image: {
          original: getImageUrl(req.file.path),
          thumbnail: getThumbnailUrl(req.file.path),
          filename: req.file.filename,
          metadata: processedImage.metadata,
        },
        readTime,
      });
    } catch (error) {
      console.error('Image upload error:', error);
      res.status(500).json({ error: 'Failed to process image' });
    }
  }
);

app.delete(
  '/api/upload/image/:filename',
  authenticateToken,
  async (req, res) => {
    try {
      const { filename } = req.params;
      const imagePath = path.join(__dirname, 'uploads', 'images', filename);

      const deleted = await deleteImage(imagePath);

      if (deleted) {
        res.json({ success: true, message: 'Image deleted successfully' });
      } else {
        res.status(404).json({ error: 'Image not found' });
      }
    } catch (error) {
      console.error('Image deletion error:', error);
      res.status(500).json({ error: 'Failed to delete image' });
    }
  }
);

// Analytics routes
app.get(
  '/api/analytics/stats/:tenantId',
  authenticateToken,
  async (req, res) => {
    try {
      const { tenantId } = req.params;

      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
      }

      const stats = await AnalyticsService.getPlatformStats(tenantId);
      res.json(stats);
    } catch (error) {
      console.error('Error getting analytics stats:', error);
      res.status(500).json({ error: 'Failed to get analytics' });
    }
  }
);

app.get(
  '/api/analytics/posts/:tenantId',
  authenticateToken,
  async (req, res) => {
    try {
      const { tenantId } = req.params;
      const { days = 30 } = req.query;

      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
      }

      const analytics = await AnalyticsService.getPostAnalytics(
        tenantId,
        parseInt(days)
      );
      res.json(analytics);
    } catch (error) {
      console.error('Error getting post analytics:', error);
      res.status(500).json({ error: 'Failed to get post analytics' });
    }
  }
);

app.get(
  '/api/analytics/users/:tenantId',
  authenticateToken,
  async (req, res) => {
    try {
      const { tenantId } = req.params;

      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
      }

      const engagement = await AnalyticsService.getUserEngagement(tenantId);
      res.json(engagement);
    } catch (error) {
      console.error('Error getting user engagement:', error);
      res.status(500).json({ error: 'Failed to get user engagement' });
    }
  }
);

app.get('/api/analytics/trending/:tenantId', async (req, res) => {
  try {
    const { tenantId } = req.params;
    const { limit = 5 } = req.query;

    const trending = await AnalyticsService.getTrendingPosts(
      tenantId,
      parseInt(limit)
    );
    res.json(trending);
  } catch (error) {
    console.error('Error getting trending posts:', error);
    res.status(500).json({ error: 'Failed to get trending posts' });
  }
});

app.post('/api/analytics/track-view/:postId', async (req, res) => {
  try {
    const { postId } = req.params;

    await AnalyticsService.trackPostView(postId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error tracking post view:', error);
    res.status(500).json({ error: 'Failed to track view' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = config.server.port;
const server = app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
  console.log(`Environment: ${config.server.env}`);
  console.log('Database connection established');
});

// Export models for other modules to use
export { Post, User, Comment, Tenant };

// Set models in analytics service to avoid circular imports
setModels({ Post, User, Comment, Tenant });

// Initialize WebSocket server
const notificationService = new NotificationService(server);
console.log('WebSocket server initialized');
