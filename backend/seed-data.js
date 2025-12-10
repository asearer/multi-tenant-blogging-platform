import { User, Post, Comment, Tenant } from './index.js';
import bcrypt from 'bcryptjs';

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
  {
    title: 'Monetizing Your Blog: A Complete Guide',
    content: `# Monetizing Your Blog: A Complete Guide

Turning your blog into a profitable business requires strategy, patience, and multiple revenue streams. Here's how to monetize effectively.

## Advertising Revenue

### Display Advertising
- **Google AdSense**: Easy to implement, good for beginners
- **Direct Sales**: Sell ad space directly to advertisers
- **Programmatic Advertising**: Automated ad buying systems

### Sponsored Content
- **Brand Partnerships**: Work with companies in your niche
- **Product Reviews**: Honest reviews of relevant products
- **Sponsored Posts**: Paid content that fits your blog's theme

## Affiliate Marketing

### Choose the Right Programs
- **Amazon Associates**: Great for product recommendations
- **Niche-Specific Programs**: Higher commissions in specialized areas
- **Digital Products**: Software, courses, and ebooks

### Best Practices
- **Disclosure**: Always disclose affiliate relationships
- **Honest Reviews**: Only promote products you believe in
- **Value First**: Focus on helping readers, not just selling

## Digital Products

### Ebooks and Guides
- **Comprehensive Content**: Create in-depth resources
- **Professional Design**: Invest in good formatting and covers
- **Marketing**: Promote through your blog and email list

### Online Courses
- **Structured Learning**: Break down complex topics into modules
- **Interactive Elements**: Include worksheets and assignments
- **Community**: Build a community around your course

## Services

### Consulting
- **Expertise**: Leverage your knowledge and experience
- **Packages**: Offer different service levels and pricing
- **Results**: Focus on delivering measurable value

### Freelance Writing
- **Portfolio**: Use your blog as a writing sample
- **Networking**: Connect with other bloggers and businesses
- **Specialization**: Focus on specific industries or topics

## Membership Sites

### Exclusive Content
- **Premium Articles**: Advanced content for paying members
- **Community Access**: Private forums and networking
- **Early Access**: Give members first access to new content

### Pricing Strategy
- **Value Proposition**: Clearly communicate the benefits
- **Tiered Pricing**: Offer different membership levels
- **Trial Periods**: Let people try before they buy

## Email Marketing

### Building Your List
- **Lead Magnets**: Offer valuable content in exchange for email addresses
- **Opt-in Forms**: Place forms strategically throughout your blog
- **Consent**: Always get explicit permission to email

### Monetization Strategies
- **Product Launches**: Promote your own products
- **Affiliate Promotions**: Recommend products to your list
- **Sponsored Emails**: Partner with brands for email campaigns

## Success Tips

- **Multiple Streams**: Don't rely on just one revenue source
- **Quality First**: Focus on creating value before monetizing
- **Patience**: Building a profitable blog takes time
- **Testing**: Experiment with different monetization strategies
- **Analytics**: Track what works and optimize accordingly

Remember, successful monetization starts with a strong foundation of valuable content and an engaged audience.`,
    excerpt:
      'Discover proven strategies for turning your blog into a profitable business with multiple revenue streams.',
    status: 'published',
    readTime: 15,
  },
  {
    title: 'The Future of Blogging: Trends to Watch',
    content: `# The Future of Blogging: Trends to Watch

The blogging landscape is constantly evolving. Here are the key trends that will shape the future of content creation.

## AI-Powered Content Creation

### Automated Writing Tools
AI is revolutionizing how we create content:

- **Content Generation**: AI can help with research and initial drafts
- **SEO Optimization**: Automated keyword research and optimization
- **Personalization**: AI-driven content recommendations for readers

### Human-AI Collaboration
The future isn't about replacing humans, but augmenting their capabilities:

- **Research Assistance**: AI can gather and analyze data quickly
- **Content Ideas**: Generate topic suggestions based on trends
- **Quality Assurance**: AI can help catch errors and improve readability

## Voice Search Optimization

### The Rise of Voice Assistants
With the growing popularity of Siri, Alexa, and Google Assistant:

- **Conversational Keywords**: Optimize for natural language queries
- **Featured Snippets**: Aim for position zero in search results
- **Local SEO**: Voice search often includes location-based queries

### Content Adaptation
- **Question-Based Content**: Answer common questions directly
- **Natural Language**: Write in a conversational tone
- **Structured Data**: Use schema markup to help voice assistants

## Video Integration

### Short-Form Video
Platforms like TikTok and Instagram Reels are changing content consumption:

- **Vertical Video**: Optimize for mobile viewing
- **Quick Tips**: Share bite-sized information
- **Behind-the-Scenes**: Show your creative process

### Live Streaming
- **Real-Time Engagement**: Connect with your audience live
- **Q&A Sessions**: Answer questions in real-time
- **Product Launches**: Build excitement around new content

## Interactive Content

### Gamification
Make your content more engaging:

- **Quizzes and Polls**: Interactive elements that encourage participation
- **Progress Tracking**: Help readers track their learning journey
- **Rewards**: Offer incentives for engagement

### Augmented Reality
- **Product Visualization**: Show products in real environments
- **Interactive Tutorials**: Step-by-step guides with AR overlays
- **Virtual Tours**: Take readers to different locations

## Sustainability and Ethics

### Green Hosting
- **Renewable Energy**: Choose hosting providers that use clean energy
- **Carbon Offsetting**: Compensate for your digital footprint
- **Efficient Code**: Optimize your website for energy efficiency

### Ethical Content
- **Fact-Checking**: Verify information before publishing
- **Diverse Perspectives**: Include multiple viewpoints
- **Transparency**: Be honest about sponsorships and partnerships

## Micro-Moments

### Instant Gratification
Readers want information quickly:

- **Quick Answers**: Provide immediate value
- **Mobile Optimization**: Ensure fast loading on mobile devices
- **Clear Structure**: Make content easy to scan

### Contextual Content
- **Location-Based**: Serve content relevant to reader's location
- **Time-Sensitive**: Publish content when readers are most active
- **Personalized**: Use data to customize the reading experience

## The Rise of Niche Communities

### Specialized Platforms
- **Industry-Specific**: Platforms tailored to specific niches
- **Expert Networks**: Connect with other professionals in your field
- **Collaborative Content**: Work with other creators

### Community-Driven Content
- **User Contributions**: Let your community create content
- **Crowdsourced Ideas**: Get topic suggestions from readers
- **Collaborative Projects**: Work together on large content pieces

## Preparing for the Future

### Skills Development
- **Video Production**: Learn basic video editing and production
- **Data Analysis**: Understand analytics and user behavior
- **AI Tools**: Familiarize yourself with AI-powered content tools

### Platform Diversification
- **Multiple Channels**: Don't rely on just one platform
- **Cross-Promotion**: Share content across different channels
- **Brand Consistency**: Maintain your voice across all platforms

The future of blogging is exciting and full of opportunities. By staying ahead of these trends, you can position yourself for long-term success in the evolving content landscape.`,
    excerpt:
      "Explore the emerging trends that will shape the future of blogging and learn how to prepare for what's coming next.",
    status: 'published',
    readTime: 18,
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
  {
    content:
      "The monetization guide is comprehensive. I'm going to start with affiliate marketing and build from there.",
    authorName: 'Lisa Thompson',
    authorEmail: 'lisa.t@example.com',
  },
  {
    content:
      "AI in content creation is fascinating. I'm excited to see how it evolves.",
    authorName: 'Alex Morgan',
    authorEmail: 'alex.m@example.com',
  },
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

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
      }
    }

    // Create sample posts
    const createdPosts = [];
    for (const postData of samplePosts) {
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
    }

    // Create sample comments
    for (let i = 0; i < sampleComments.length; i++) {
      const comment = sampleComments[i];
      const post = createdPosts[i % createdPosts.length]; // Distribute comments across posts

      await Comment.create({
        ...comment,
        PostId: post.id,
        isApproved: true,
        createdAt: new Date(
          Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
        ), // Random date in last 7 days
      });
      console.log(`✅ Created comment on: ${post.title}`);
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
  }
}

// Run the seeding
seedDatabase();
