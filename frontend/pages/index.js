import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import {
  BookOpenIcon,
  UsersIcon,
  ShieldCheckIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline'
import axios from 'axios'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'

export default function Home() {
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecentPosts()
  }, [])

  const fetchRecentPosts = async () => {
    try {
      // Fetch posts from the default tenant (ID 1)
      const response = await axios.get(
        'http://localhost:4001/api/tenants/1/posts?status=published'
      )
      setRecentPosts(response.data.slice(0, 3)) // Show only 3 recent posts
    } catch (error) {
      console.error('Error fetching recent posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      name: 'Multi-Tenant Architecture',
      description: 'Support multiple blogs with isolated content and users',
      icon: UsersIcon,
    },
    {
      name: 'Markdown Support',
      description: 'Write rich content with full markdown capabilities',
      icon: BookOpenIcon,
    },
    {
      name: 'Role-Based Access',
      description: 'Secure access control with admin, author, and user roles',
      icon: ShieldCheckIcon,
    },
    {
      name: 'Analytics Ready',
      description: 'Built-in analytics and insights for your content',
      icon: ChartBarIcon,
    },
  ]

  return (
    <Layout>
      {/* Hero section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Multi-Tenant Blogging Platform
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              A powerful, scalable platform for managing multiple blogs with
              advanced features, role-based access control, and beautiful
              content management.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="/register" className="btn-primary px-8 py-3 text-lg">
                Get started
              </Link>
              <Link href="/blog" className="btn-secondary px-8 py-3 text-lg">
                View Blog
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features section */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary-600">
              Advanced Features
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to build successful blogs
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Our platform provides enterprise-grade features while maintaining
              simplicity and ease of use.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.name} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <feature.icon
                      className="h-5 w-5 flex-none text-primary-600"
                      aria-hidden="true"
                    />
                    {feature.name}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Recent posts section */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary-600">
              Latest Content
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Recent blog posts
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Check out the latest content from our community of writers.
            </p>
          </div>

          {loading ? (
            <div className="mt-16 text-center">
              <div
                className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                role="status"
              >
                <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                  Loading...
                </span>
              </div>
            </div>
          ) : recentPosts.length > 0 ? (
            <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {recentPosts.map((post) => (
                <article key={post.id} className="flex flex-col items-start">
                  <div className="flex items-center gap-x-4 text-xs">
                    <time dateTime={post.publishedAt} className="text-gray-500">
                      {formatDistanceToNow(new Date(post.publishedAt), {
                        addSuffix: true,
                      })}
                    </time>
                    <span className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">
                      {post.User?.username || 'Anonymous'}
                    </span>
                  </div>
                  <div className="group relative">
                    <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                      <Link href={`/blog/${post.id}`}>
                        <span className="absolute inset-0" />
                        {post.title}
                      </Link>
                    </h3>
                    {post.excerpt && (
                      <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-16 text-center text-gray-500">
              <p>No posts available yet. Be the first to create content!</p>
            </div>
          )}

          <div className="mt-16 text-center">
            <Link href="/blog" className="btn-primary">
              View all posts
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
