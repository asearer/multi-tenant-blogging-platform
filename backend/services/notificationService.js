import { Server } from 'socket.io';

export class NotificationService {
  constructor(server) {
    this.io = new Server(server, {
      cors: {
        origin: 'http://localhost:3001',
        methods: ['GET', 'POST'],
      },
    });

    this.connectedUsers = new Map(); // userId -> socketId
    this.setupSocketHandlers();
  }

  setupSocketHandlers() {
    this.io.on('connection', (socket) => {
      console.log('User connected:', socket.id);

      // Authenticate user and store connection
      socket.on('authenticate', (data) => {
        if (data.userId) {
          this.connectedUsers.set(data.userId, socket.id);
          socket.userId = data.userId;
          console.log(`User ${data.userId} authenticated`);
        }
      });

      // Handle disconnection
      socket.on('disconnect', () => {
        if (socket.userId) {
          this.connectedUsers.delete(socket.userId);
          console.log(`User ${socket.userId} disconnected`);
        }
      });

      // Join tenant room
      socket.on('join-tenant', (tenantId) => {
        socket.join(`tenant-${tenantId}`);
        console.log(`User joined tenant ${tenantId}`);
      });

      // Leave tenant room
      socket.on('leave-tenant', (tenantId) => {
        socket.leave(`tenant-${tenantId}`);
        console.log(`User left tenant ${tenantId}`);
      });
    });
  }

  // Send notification to specific user
  sendToUser(userId, notification) {
    const socketId = this.connectedUsers.get(userId);
    if (socketId) {
      this.io.to(socketId).emit('notification', notification);
    }
  }

  // Send notification to all users in a tenant
  sendToTenant(tenantId, notification) {
    this.io.to(`tenant-${tenantId}`).emit('notification', notification);
  }

  // Send notification to all connected users
  sendToAll(notification) {
    this.io.emit('notification', notification);
  }

  // Comment notification
  async notifyCommentAdded(postId, comment, postAuthorId, tenantId) {
    const notification = {
      type: 'comment_added',
      title: 'New Comment',
      message: `New comment on your post: "${comment.content.substring(0, 50)}..."`,
      data: {
        postId,
        commentId: comment.id,
        author: comment.User?.username || comment.authorName,
        content: comment.content,
      },
      timestamp: new Date(),
      read: false,
    };

    // Notify post author
    this.sendToUser(postAuthorId, notification);

    // Notify tenant admins
    this.sendToTenant(tenantId, {
      ...notification,
      title: 'Comment Requires Approval',
      message: `New comment requires approval on post ID: ${postId}`,
    });
  }

  // Post published notification
  async notifyPostPublished(post, tenantId) {
    const notification = {
      type: 'post_published',
      title: 'Post Published',
      message: `"${post.title}" has been published`,
      data: {
        postId: post.id,
        title: post.title,
        author: post.User?.username,
      },
      timestamp: new Date(),
      read: false,
    };

    this.sendToTenant(tenantId, notification);
  }

  // Comment approved notification
  async notifyCommentApproved(comment, commentAuthorId) {
    const notification = {
      type: 'comment_approved',
      title: 'Comment Approved',
      message: 'Your comment has been approved and is now visible',
      data: {
        commentId: comment.id,
        postId: comment.PostId,
        content: comment.content,
      },
      timestamp: new Date(),
      read: false,
    };

    this.sendToUser(commentAuthorId, notification);
  }

  // User role changed notification
  async notifyRoleChanged(userId, newRole, tenantId) {
    const notification = {
      type: 'role_changed',
      title: 'Role Updated',
      message: `Your role has been changed to: ${newRole}`,
      data: {
        newRole,
        timestamp: new Date(),
      },
      timestamp: new Date(),
      read: false,
    };

    this.sendToUser(userId, notification);
  }

  // System notification
  async notifySystem(message, tenantId, level = 'info') {
    const notification = {
      type: 'system',
      title: 'System Notification',
      message,
      level, // info, warning, error
      timestamp: new Date(),
      read: false,
    };

    this.sendToTenant(tenantId, notification);
  }

  // Get connected users count
  getConnectedUsersCount() {
    return this.connectedUsers.size;
  }

  // Get connected users for a tenant
  getConnectedUsersForTenant(tenantId) {
    // This would require additional logic to track tenant associations
    return this.connectedUsers.size;
  }
}
