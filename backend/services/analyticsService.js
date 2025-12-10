import { Sequelize, DataTypes } from 'sequelize';
import { Op } from 'sequelize';

// We'll define these models locally to avoid circular imports
let Post, User, Comment, Tenant;

export function setModels(models) {
  Post = models.Post;
  User = models.User;
  Comment = models.Comment;
  Tenant = models.Tenant;
}

export class AnalyticsService {
  // Get overall platform statistics
  static async getPlatformStats(tenantId) {
    try {
      const [
        totalPosts,
        totalUsers,
        totalComments,
        publishedPosts,
        draftPosts,
      ] = await Promise.all([
        Post.count({ where: { TenantId: tenantId } }),
        User.count({ where: { TenantId: tenantId } }),
        Comment.count({
          include: [
            {
              model: Post,
              where: { TenantId: tenantId },
            },
          ],
        }),
        Post.count({ where: { TenantId: tenantId, status: 'published' } }),
        Post.count({ where: { TenantId: tenantId, status: 'draft' } }),
      ]);

      return {
        totalPosts,
        totalUsers,
        totalComments,
        publishedPosts,
        draftPosts,
        engagementRate:
          totalPosts > 0 ? (totalComments / totalPosts).toFixed(2) : 0,
      };
    } catch (error) {
      console.error('Error getting platform stats:', error);
      throw error;
    }
  }

  // Get post performance metrics
  static async getPostAnalytics(tenantId, days = 30) {
    try {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const posts = await Post.findAll({
        where: {
          TenantId: tenantId,
          status: 'published',
          publishedAt: {
            [Op.gte]: startDate,
          },
        },
        include: [
          { model: User, attributes: ['username'] },
          { model: Comment, where: { isApproved: true }, required: false },
        ],
        order: [['viewCount', 'DESC']],
        limit: 10,
      });

      return posts.map((post) => ({
        id: post.id,
        title: post.title,
        author: post.User?.username,
        viewCount: post.viewCount,
        commentCount: post.Comments?.length || 0,
        publishedAt: post.publishedAt,
        readTime: post.readTime,
        engagementScore:
          post.viewCount * 0.6 + (post.Comments?.length || 0) * 0.4,
      }));
    } catch (error) {
      console.error('Error getting post analytics:', error);
      throw error;
    }
  }

  // Get user engagement metrics
  static async getUserEngagement(tenantId) {
    try {
      const users = await User.findAll({
        where: { TenantId: tenantId },
        include: [
          {
            model: Post,
            where: { status: 'published' },
            required: false,
          },
          {
            model: Comment,
            required: false,
          },
        ],
        attributes: ['id', 'username', 'email', 'role', 'createdAt'],
      });

      return users.map((user) => ({
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        joinDate: user.createdAt,
        postsCount: user.Posts?.length || 0,
        commentsCount: user.Comments?.length || 0,
        totalViews:
          user.Posts?.reduce((sum, post) => sum + (post.viewCount || 0), 0) ||
          0,
        engagementScore:
          (user.Posts?.length || 0) * 10 + (user.Comments?.length || 0) * 2,
      }));
    } catch (error) {
      console.error('Error getting user engagement:', error);
      throw error;
    }
  }

  // Track post view
  static async trackPostView(postId) {
    try {
      await Post.increment('viewCount', { where: { id: postId } });
      return true;
    } catch (error) {
      console.error('Error tracking post view:', error);
      return false;
    }
  }

  // Get trending posts
  static async getTrendingPosts(tenantId, limit = 5) {
    try {
      const posts = await Post.findAll({
        where: {
          TenantId: tenantId,
          status: 'published',
        },
        include: [
          { model: User, attributes: ['username'] },
          { model: Comment, where: { isApproved: true }, required: false },
        ],
        order: [
          ['viewCount', 'DESC'],
          ['publishedAt', 'DESC'],
        ],
        limit,
      });

      return posts.map((post) => ({
        id: post.id,
        title: post.title,
        excerpt: post.excerpt,
        author: post.User?.username,
        viewCount: post.viewCount,
        commentCount: post.Comments?.length || 0,
        publishedAt: post.publishedAt,
        readTime: post.readTime,
        featuredImage: post.featuredImage,
      }));
    } catch (error) {
      console.error('Error getting trending posts:', error);
      throw error;
    }
  }

  // Get content calendar
  static async getContentCalendar(tenantId, month, year) {
    try {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);

      const posts = await Post.findAll({
        where: {
          TenantId: tenantId,
          publishedAt: {
            [Op.between]: [startDate, endDate],
          },
        },
        include: [{ model: User, attributes: ['username'] }],
        order: [['publishedAt', 'ASC']],
      });

      // Group posts by date
      const calendar = {};
      posts.forEach((post) => {
        const date = post.publishedAt.toISOString().split('T')[0];
        if (!calendar[date]) {
          calendar[date] = [];
        }
        calendar[date].push({
          id: post.id,
          title: post.title,
          author: post.User?.username,
          status: post.status,
        });
      });

      return calendar;
    } catch (error) {
      console.error('Error getting content calendar:', error);
      throw error;
    }
  }
}
