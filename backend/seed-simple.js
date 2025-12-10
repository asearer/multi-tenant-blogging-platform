import { Sequelize, DataTypes } from 'sequelize';
import bcrypt from 'bcryptjs';

// Database configuration
const sequelize = new Sequelize('multi_tenant_blog', 'alonzasearer', '', {
  host: 'localhost',
  port: 5432,
  dialect: 'postgres',
  logging: false,
});

// Define models locally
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

// Set up associations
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

const samplePosts = [
  {
    title: 'Getting Started with Multi-Tenant Blogging',
    content: `# Getting Started with Multi-Tenant Blogging

Welcome to the future of content management! Multi-tenant blogging platforms are revolutionizing how organizations manage their digital presence.

## What is Multi-Tenancy?

Multi-tenancy is an architecture where a single instance of software serves multiple customers (tenants). Each tenant's data is isolated and secure, while sharing the same application infrastructure.

### Key Benefits:

- **Cost Efficiency**: Shared infrastructure reduces costs
- **Scalability**: Easy to add new tenants
- **Maintenance**: Single codebase to maintain
- **Security**: Complete data isolation

## Getting Started

1. **Choose Your Platform**: Select a multi-tenant solution
2. **Set Up Your Tenant**: Configure your unique space
3. **Customize Your Branding**: Make it your own
4. **Start Publishing**: Begin creating content

The possibilities are endless with this powerful architecture!`,
    excerpt:
      'Discover the power of multi-tenant blogging platforms and how they can transform your content management strategy.',
    status: 'published',
    readTime: 5,
  },
  {
    title: 'The Art of Content Creation in 2024',
    content: `# The Art of Content Creation in 2024

Content creation has evolved dramatically over the past decade. In 2024, successful content creators need to master multiple formats and platforms.

## Understanding Your Audience

Before you start creating, you need to understand who you're writing for:

- **Demographics**: Age, location, interests
- **Pain Points**: What problems do they face?
- **Goals**: What are they trying to achieve?
- **Platform Preferences**: Where do they consume content?

## Content Formats That Work

### 1. Long-Form Articles
Deep, comprehensive content that provides real value.

### 2. Video Content
Short-form videos are dominating social media.

### 3. Interactive Content
Quizzes, polls, and interactive elements engage users.

### 4. User-Generated Content
Encourage your community to create content.

## Tips for Success

- **Consistency**: Post regularly and maintain quality
- **Authenticity**: Be genuine and transparent
- **Engagement**: Respond to comments and feedback
- **Analytics**: Track what works and optimize

Remember, great content is not just about writing—it's about creating value for your audience.`,
    excerpt:
      'Master the fundamentals of modern content creation and learn strategies that will help you stand out in 2024.',
    status: 'published',
    readTime: 8,
  },
  {
    title: 'Building a Successful Blog Community',
    content: `# Building a Successful Blog Community

Creating great content is only half the battle. Building an engaged community around your blog is what separates successful bloggers from the rest.

## Why Community Matters

A strong community provides:

- **Feedback and Ideas**: Your readers become your content advisors
- **Loyal Audience**: Regular readers who share your content
- **Network Effects**: Community members bring more members
- **Monetization Opportunities**: Engaged audiences are more valuable

## Strategies for Community Building

### 1. Encourage Comments
Ask questions at the end of your posts. Make it easy for readers to engage.

### 2. Respond to Every Comment
Show your readers that you value their input. This builds trust and loyalty.

### 3. Create Discussion Topics
Write posts that naturally encourage discussion and debate.

### 4. Host Events
Webinars, live Q&As, and virtual meetups bring your community together.

### 5. User-Generated Content
Feature guest posts from your community members.

## Building Trust

Trust is the foundation of any successful community:

- **Be Transparent**: Share your process and behind-the-scenes content
- **Admit Mistakes**: Nobody's perfect, and honesty builds credibility
- **Show Personality**: Let your readers get to know the real you
- **Consistency**: Regular posting builds expectations and trust

## Measuring Success

Track these metrics to measure your community's health:

- **Comment Count**: Are people engaging with your content?
- **Time on Page**: Are readers actually reading your posts?
- **Social Shares**: Is your content being shared?
- **Return Visitors**: Are people coming back?

Building a community takes time, but the rewards are worth it. Start today and watch your blog transform from a publication into a thriving community.`,
    excerpt:
      'Learn proven strategies for building an engaged community around your blog and turning readers into loyal followers.',
    status: 'published',
    readTime: 12,
  },
  {
    title: 'SEO Strategies for Blog Growth',
    content: `# SEO Strategies for Blog Growth

Search Engine Optimization (SEO) is crucial for driving organic traffic to your blog. Here are proven strategies to improve your search rankings.

## Keyword Research

Start with thorough keyword research:

- **Long-tail Keywords**: Target specific, less competitive phrases
- **Search Intent**: Understand what users are looking for
- **Competition Analysis**: Identify opportunities in your niche
- **Search Volume**: Focus on keywords with decent traffic

## On-Page SEO

### Title Tags
Your title tag should be compelling and include your target keyword.

### Meta Descriptions
Write compelling descriptions that encourage clicks while accurately describing your content.

### Header Structure
Use H1, H2, and H3 tags to structure your content logically.

### Internal Linking
Link to other relevant posts on your blog to keep readers engaged.

## Content Quality

Google rewards high-quality content:

- **Comprehensive Coverage**: Cover topics thoroughly
- **Original Research**: Provide unique insights and data
- **Readability**: Write in clear, accessible language
- **Regular Updates**: Keep content fresh and relevant

## Technical SEO

- **Page Speed**: Optimize images and minimize code
- **Mobile-First**: Ensure your site works perfectly on mobile
- **Schema Markup**: Help search engines understand your content
- **XML Sitemaps**: Make it easy for search engines to crawl your site

## Link Building

Quality backlinks are still important:

- **Guest Posting**: Write for other blogs in your niche
- **Broken Link Building**: Find and replace broken links with your content
- **Resource Pages**: Get listed on relevant resource pages
- **Social Media**: Share your content on social platforms

Remember, SEO is a long-term strategy. Focus on creating valuable content and the rankings will follow.`,
    excerpt:
      'Master the essential SEO strategies that will help your blog rank higher in search results and drive more organic traffic.',
    status: 'published',
    readTime: 10,
  },
];

const sampleComments = [
  {
    content:
      'This is exactly what I needed! The multi-tenant approach makes so much sense for our organization.',
    authorName: 'Sarah Johnson',
    authorEmail: 'sarah.j@example.com',
  },
  {
    content:
      'Great insights on content creation. I especially liked the section about understanding your audience.',
    authorName: 'Mike Chen',
    authorEmail: 'mike.chen@example.com',
  },
  {
    content:
      "Building community is so important. I've seen a huge difference in engagement since I started responding to every comment.",
    authorName: 'Emily Rodriguez',
    authorEmail: 'emily.r@example.com',
  },
  {
    content:
      "These SEO strategies are gold! I've already implemented a few and seeing results.",
    authorName: 'David Kim',
    authorEmail: 'david.kim@example.com',
  },
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Test connection
    await sequelize.authenticate();
    console.log('✅ Database connection established');

    // Get the default tenant
    const defaultTenant = await Tenant.findOne({
      where: { subdomain: 'default' },
    });
    if (!defaultTenant) {
      console.error(
        '❌ Default tenant not found. Please run the setup-db script first.'
      );
      return;
    }

    // Get the admin user
    const adminUser = await User.findOne({
      where: { email: 'admin@example.com' },
    });
    if (!adminUser) {
      console.error(
        '❌ Admin user not found. Please run the setup-db script first.'
      );
      return;
    }

    // Create additional users
    const additionalUsers = [
      {
        username: 'contentcreator',
        email: 'creator@example.com',
        password: await bcrypt.hash('creator123', 10),
        role: 'author',
        TenantId: defaultTenant.id,
      },
      {
        username: 'blogger2024',
        email: 'blogger@example.com',
        password: await bcrypt.hash('blogger123', 10),
        role: 'author',
        TenantId: defaultTenant.id,
      },
    ];

    for (const userData of additionalUsers) {
      const existingUser = await User.findOne({
        where: { email: userData.email },
      });
      if (!existingUser) {
        await User.create(userData);
        console.log(`✅ Created user: ${userData.username}`);
      } else {
        console.log(`ℹ️  User already exists: ${userData.username}`);
      }
    }

    // Create sample posts
    const createdPosts = [];
    for (const postData of samplePosts) {
      const existingPost = await Post.findOne({
        where: { title: postData.title },
      });
      if (!existingPost) {
        const post = await Post.create({
          ...postData,
          UserId: adminUser.id,
          TenantId: defaultTenant.id,
          publishedAt: new Date(
            Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
          ), // Random date in last 30 days
        });
        createdPosts.push(post);
        console.log(`✅ Created post: ${post.title}`);
      } else {
        console.log(`ℹ️  Post already exists: ${postData.title}`);
        createdPosts.push(existingPost);
      }
    }

    // Create sample comments
    for (let i = 0; i < sampleComments.length; i++) {
      const comment = sampleComments[i];
      const post = createdPosts[i % createdPosts.length]; // Distribute comments across posts

      const existingComment = await Comment.findOne({
        where: {
          content: comment.content,
          PostId: post.id,
        },
      });

      if (!existingComment) {
        await Comment.create({
          ...comment,
          PostId: post.id,
          isApproved: true,
          createdAt: new Date(
            Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
          ), // Random date in last 7 days
        });
        console.log(`✅ Created comment on: ${post.title}`);
      } else {
        console.log(`ℹ️  Comment already exists on: ${post.title}`);
      }
    }

    // Add some view counts to make analytics interesting
    for (const post of createdPosts) {
      const viewCount = Math.floor(Math.random() * 500) + 50; // Random views between 50-550
      await post.update({ viewCount });
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log(
      `📊 Created ${createdPosts.length} posts with ${sampleComments.length} comments`
    );
    console.log(`👥 Added ${additionalUsers.length} additional users`);
    console.log('🚀 Your demo platform is now ready with sample content!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await sequelize.close();
  }
}

// Run the seeding
seedDatabase();
