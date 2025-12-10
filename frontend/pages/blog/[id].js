import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import ReactMarkdown from 'react-markdown'
import { formatDistanceToNow } from 'date-fns'
import {
  HeartIcon,
  ChatBubbleLeftIcon,
  ShareIcon,
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'
import { useAuth } from '../../hooks/useAuth'
import axios from 'axios'
import { toast } from 'react-hot-toast'

export default function BlogPost() {
  const router = useRouter()
  const { id } = router.query
  const { user } = useAuth()

  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [commentForm, setCommentForm] = useState({
    content: '',
    authorName: '',
    authorEmail: '',
  })
  const [submittingComment, setSubmittingComment] = useState(false)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    if (id) {
      fetchPost()
    }
  }, [id])

  const fetchPost = async () => {
    try {
      setLoading(true)
      // For now, we'll use tenant ID 1 (default tenant)
      const response = await axios.get(
        `http://localhost:4001/api/tenants/1/posts/${id}`
      )
      setPost(response.data)
    } catch (error) {
      console.error('Error fetching post:', error)
      toast.error('Post not found')
      router.push('/blog')
    } finally {
      setLoading(false)
    }
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault()

    if (!commentForm.content.trim()) {
      toast.error('Please enter a comment')
      return
    }

    if (
      !user &&
      (!commentForm.authorName.trim() || !commentForm.authorEmail.trim())
    ) {
      toast.error('Please provide your name and email')
      return
    }

    setSubmittingComment(true)

    try {
      const commentData = {
        content: commentForm.content,
        ...(user
          ? {}
          : {
              authorName: commentForm.authorName,
              authorEmail: commentForm.authorEmail,
            }),
      }

      await axios.post(
        `http://localhost:4001/api/tenants/1/posts/${id}/comments`,
        commentData
      )

      toast.success(
        'Comment submitted successfully! It will be visible after approval.'
      )
      setCommentForm({ content: '', authorName: '', authorEmail: '' })

      // Refresh the post to show the new comment
      fetchPost()
    } catch (error) {
      toast.error('Failed to submit comment')
    } finally {
      setSubmittingComment(false)
    }
  }

  const handleLike = () => {
    setLiked(!liked)
    // In a real app, you'd send this to the backend
    toast.success(liked ? 'Post unliked' : 'Post liked!')
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt || post.title,
          url: window.location.href,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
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

  if (!post) {
    return (
      <Layout>
        <div className="py-12 text-center">
          <p className="text-lg text-gray-500">Post not found</p>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <article className="mx-auto max-w-4xl">
        {/* Post Header */}
        <header className="mb-8">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            {post.title}
          </h1>

          <div className="mb-6 flex items-center gap-x-4 text-sm text-gray-500">
            <time dateTime={post.publishedAt}>
              {formatDistanceToNow(new Date(post.publishedAt), {
                addSuffix: true,
              })}
            </time>
            <span>by {post.User?.username || 'Anonymous'}</span>
            {post.Comments && (
              <span>
                {post.Comments.length} comment
                {post.Comments.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>

          {post.excerpt && (
            <p className="text-xl leading-relaxed text-gray-600">
              {post.excerpt}
            </p>
          )}
        </header>

        {/* Post Content */}
        <div className="prose prose-lg mb-12 max-w-none">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {/* Post Actions */}
        <div className="mb-8 flex items-center gap-x-6 border-t border-gray-200 py-6">
          <button
            onClick={handleLike}
            className={`flex items-center gap-x-2 rounded-lg px-4 py-2 transition-colors ${
              liked
                ? 'bg-red-50 text-red-600 hover:bg-red-100'
                : 'text-gray-600 hover:bg-gray-50 hover:text-red-600'
            }`}
          >
            {liked ? (
              <HeartIconSolid className="h-5 w-5" />
            ) : (
              <HeartIcon className="h-5 w-5" />
            )}
            <span>{liked ? 'Liked' : 'Like'}</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-x-2 rounded-lg px-4 py-2 text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
          >
            <ShareIcon className="h-5 w-5" />
            <span>Share</span>
          </button>
        </div>

        {/* Comments Section */}
        <section className="border-t border-gray-200 pt-8">
          <h3 className="mb-6 text-2xl font-bold text-gray-900">
            Comments ({post.Comments?.length || 0})
          </h3>

          {/* Comment Form */}
          <div className="mb-8">
            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="comment"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Add a comment
                </label>
                <textarea
                  id="comment"
                  rows={4}
                  className="input-field"
                  placeholder="Share your thoughts..."
                  value={commentForm.content}
                  onChange={(e) =>
                    setCommentForm({ ...commentForm, content: e.target.value })
                  }
                  required
                />
              </div>

              {!user && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="authorName"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="authorName"
                      className="input-field"
                      placeholder="Your name"
                      value={commentForm.authorName}
                      onChange={(e) =>
                        setCommentForm({
                          ...commentForm,
                          authorName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="authorEmail"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="authorEmail"
                      className="input-field"
                      placeholder="your@email.com"
                      value={commentForm.authorEmail}
                      onChange={(e) =>
                        setCommentForm({
                          ...commentForm,
                          authorEmail: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submittingComment}
                className="btn-primary"
              >
                {submittingComment ? 'Submitting...' : 'Post Comment'}
              </button>
            </form>
          </div>

          {/* Comments List */}
          <div className="space-y-6">
            {post.Comments && post.Comments.length > 0 ? (
              post.Comments.map((comment) => (
                <div key={comment.id} className="rounded-lg bg-gray-50 p-4">
                  <div className="mb-2 flex items-start justify-between">
                    <div className="flex items-center gap-x-2">
                      <span className="font-medium text-gray-900">
                        {comment.User?.username ||
                          comment.authorName ||
                          'Anonymous'}
                      </span>
                      <time className="text-sm text-gray-500">
                        {formatDistanceToNow(new Date(comment.createdAt), {
                          addSuffix: true,
                        })}
                      </time>
                    </div>
                  </div>
                  <p className="text-gray-700">{comment.content}</p>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-gray-500">
                No comments yet. Be the first to share your thoughts!
              </p>
            )}
          </div>
        </section>
      </article>
    </Layout>
  )
}
