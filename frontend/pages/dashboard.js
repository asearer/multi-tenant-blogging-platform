import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '../components/Layout'
import { useAuth } from '../hooks/useAuth'
import {
  ChartBarIcon,
  UsersIcon,
  DocumentTextIcon,
  ChatBubbleLeftIcon,
  EyeIcon,
  ClockIcon,
  TrendingUpIcon,
} from '@heroicons/react/24/outline'
import axios from 'axios'
import { toast } from 'react-hot-toast'

export default function Dashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState(null)
  const [postAnalytics, setPostAnalytics] = useState([])
  const [userEngagement, setUserEngagement] = useState([])
  const [trendingPosts, setTrendingPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState(30)

  // Redirect if not admin
  useEffect(() => {
    if (user && user.role !== 'admin') {
      router.push('/')
    }
  }, [user, router])

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchDashboardData()
    }
  }, [user, timeRange])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const tenantId = user?.tenantId || 1

      const [statsRes, analyticsRes, engagementRes, trendingRes] =
        await Promise.all([
          axios.get(`http://localhost:4001/api/analytics/stats/${tenantId}`),
          axios.get(
            `http://localhost:4001/api/analytics/posts/${tenantId}?days=${timeRange}`
          ),
          axios.get(`http://localhost:4001/api/analytics/users/${tenantId}`),
          axios.get(`http://localhost:4001/api/analytics/trending/${tenantId}`),
        ])

      setStats(statsRes.data)
      setPostAnalytics(analyticsRes.data)
      setUserEngagement(engagementRes.data)
      setTrendingPosts(trendingRes.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (!user || user.role !== 'admin') {
    return null
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex min-h-96 items-center justify-center">
          <div
            className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
            role="status"
          >
            <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
              Loading...
            </span>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Analytics Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Monitor your platform&apos;s performance and user engagement.
          </p>
        </div>

        {/* Time Range Selector */}
        <div className="mb-6">
          <label
            htmlFor="timeRange"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Time Range
          </label>
          <select
            id="timeRange"
            value={timeRange}
            onChange={(e) => setTimeRange(parseInt(e.target.value))}
            className="input-field max-w-xs"
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <DocumentTextIcon className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">
                    Total Posts
                  </p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {stats.totalPosts}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <UsersIcon className="h-8 w-8 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">
                    Total Users
                  </p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {stats.totalUsers}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ChatBubbleLeftIcon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">
                    Total Comments
                  </p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {stats.totalComments}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <ChartBarIcon className="h-8 w-8 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">
                    Engagement Rate
                  </p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {stats.engagementRate}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Post Performance */}
        <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Top Performing Posts
            </h3>
            <div className="space-y-4">
              {postAnalytics.slice(0, 5).map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                >
                  <div className="flex-1">
                    <h4 className="truncate font-medium text-gray-900">
                      {post.title}
                    </h4>
                    <p className="text-sm text-gray-500">by {post.author}</p>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <EyeIcon className="mr-1 h-4 w-4" />
                      {post.viewCount}
                    </div>
                    <div className="flex items-center">
                      <ChatBubbleLeftIcon className="mr-1 h-4 w-4" />
                      {post.commentCount}
                    </div>
                    <div className="flex items-center">
                      <ClockIcon className="mr-1 h-4 w-4" />
                      {post.readTime || 3}m
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              User Engagement
            </h3>
            <div className="space-y-4">
              {userEngagement.slice(0, 5).map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">
                      {user.username}
                    </h4>
                    <p className="text-sm capitalize text-gray-500">
                      {user.role}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <DocumentTextIcon className="mr-1 h-4 w-4" />
                      {user.postsCount}
                    </div>
                    <div className="flex items-center">
                      <ChatBubbleLeftIcon className="mr-1 h-4 w-4" />
                      {user.commentsCount}
                    </div>
                    <div className="flex items-center">
                      <EyeIcon className="mr-1 h-4 w-4" />
                      {user.totalViews}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trending Posts */}
        <div className="card mb-8">
          <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
            <TrendingUpIcon className="mr-2 h-5 w-5 text-orange-500" />
            Trending Posts
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trendingPosts.map((post) => (
              <div key={post.id} className="rounded-lg bg-gray-50 p-4">
                {post.featuredImage && (
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="mb-3 h-32 w-full rounded-lg object-cover"
                  />
                )}
                <h4 className="mb-2 line-clamp-2 font-medium text-gray-900">
                  {post.title}
                </h4>
                <p className="mb-3 line-clamp-2 text-sm text-gray-600">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>by {post.author}</span>
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center">
                      <EyeIcon className="mr-1 h-4 w-4" />
                      {post.viewCount}
                    </span>
                    <span className="flex items-center">
                      <ChatBubbleLeftIcon className="mr-1 h-4 w-4" />
                      {post.commentCount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Quick Actions
          </h3>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => router.push('/create-post')}
              className="btn-primary"
            >
              Create New Post
            </button>
            <button
              onClick={() => router.push('/blog')}
              className="btn-secondary"
            >
              View All Posts
            </button>
            <button onClick={fetchDashboardData} className="btn-secondary">
              Refresh Data
            </button>
          </div>
        </div>
      </div>
    </Layout>
  )
}
