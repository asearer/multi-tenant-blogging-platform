import { useState } from 'react'
import { useRouter } from 'next/router'
import Layout from '../components/Layout'
import { useAuth } from '../hooks/useAuth'
import { toast } from 'react-hot-toast'
import axios from 'axios'
import {
  ArrowLeftIcon,
  PhotoIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function CreatePost() {
  const router = useRouter()
  const { user } = useAuth()

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    status: 'draft',
    featuredImage: '',
    imageAlt: '',
  })
  const [loading, setLoading] = useState(false)
  const [imageUploading, setImageUploading] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  // Redirect if user is not authorized
  if (user && !['admin', 'author'].includes(user.role)) {
    router.push('/')
    return null
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        // 5MB limit
        toast.error('Image size must be less than 5MB')
        return
      }

      setSelectedImage(file)
      const reader = new FileReader()
      reader.onload = () => setImagePreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleImageUpload = async () => {
    if (!selectedImage) return

    setImageUploading(true)
    const formData = new FormData()
    formData.append('image', selectedImage)
    formData.append('content', formData.content || '')

    try {
      const response = await axios.post(
        'http://localhost:4001/api/upload/image',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )

      setFormData((prev) => ({
        ...prev,
        featuredImage: response.data.image.original,
        imageAlt: selectedImage.name,
      }))

      toast.success('Image uploaded successfully!')
    } catch (error) {
      console.error('Image upload error:', error)
      toast.error('Failed to upload image')
    } finally {
      setImageUploading(false)
    }
  }

  const removeImage = () => {
    setSelectedImage(null)
    setImagePreview(null)
    setFormData((prev) => ({
      ...prev,
      featuredImage: '',
      imageAlt: '',
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.title.trim()) {
      toast.error('Please enter a title')
      return
    }

    if (!formData.content.trim()) {
      toast.error('Please enter content')
      return
    }

    setLoading(true)

    try {
      // For now, we'll use tenant ID 1 (default tenant)
      const response = await axios.post(
        'http://localhost:4001/api/tenants/1/posts',
        {
          ...formData,
          status: formData.status,
        }
      )

      toast.success(
        `Post ${formData.status === 'published' ? 'published' : 'saved'} successfully!`
      )

      if (formData.status === 'published') {
        router.push(`/blog/${response.data.id}`)
      } else {
        router.push('/blog')
      }
    } catch (error) {
      console.error('Error creating post:', error)
      toast.error('Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveDraft = () => {
    setFormData((prev) => ({ ...prev, status: 'draft' }))
  }

  const handlePublish = () => {
    setFormData((prev) => ({ ...prev, status: 'published' }))
  }

  return (
    <Layout>
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-x-4">
            <Link
              href="/blog"
              className="flex items-center gap-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Blog
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Post</h1>
          <p className="mt-2 text-gray-600">
            Share your thoughts and ideas with the world.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              className="input-field text-xl"
              placeholder="Enter your post title..."
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          {/* Featured Image */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Featured Image
            </label>

            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="h-48 w-full rounded-lg border border-gray-300 object-cover"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute right-2 top-2 rounded-full bg-red-600 p-1 text-white hover:bg-red-700"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center">
                <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <span className="btn-primary">Select Image</span>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />
                  </label>
                  <p className="mt-2 text-sm text-gray-500">
                    PNG, JPG, GIF up to 5MB
                  </p>
                </div>
              </div>
            )}

            {selectedImage && !formData.featuredImage && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleImageUpload}
                  disabled={imageUploading}
                  className="btn-primary"
                >
                  {imageUploading ? 'Uploading...' : 'Upload Image'}
                </button>
              </div>
            )}

            {formData.featuredImage && (
              <div className="mt-4">
                <label
                  htmlFor="imageAlt"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Image Alt Text
                </label>
                <input
                  type="text"
                  id="imageAlt"
                  name="imageAlt"
                  className="input-field"
                  placeholder="Describe the image for accessibility..."
                  value={formData.imageAlt}
                  onChange={handleChange}
                />
              </div>
            )}
          </div>

          {/* Excerpt */}
          <div>
            <label
              htmlFor="excerpt"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Excerpt
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              rows={3}
              className="input-field"
              placeholder="A brief summary of your post (optional)..."
              value={formData.excerpt}
              onChange={handleChange}
            />
            <p className="mt-1 text-sm text-gray-500">
              This will appear in post previews and search results.
            </p>
          </div>

          {/* Content */}
          <div>
            <label
              htmlFor="content"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Content *
            </label>
            <textarea
              id="content"
              name="content"
              rows={20}
              required
              className="input-field font-mono text-sm"
              placeholder="Write your post content here... You can use Markdown formatting."
              value={formData.content}
              onChange={handleChange}
            />
            <div className="mt-2 text-sm text-gray-500">
              <p>You can use Markdown formatting:</p>
              <ul className="mt-1 list-inside list-disc space-y-1">
                <li>
                  <code>**bold**</code> for <strong>bold text</strong>
                </li>
                <li>
                  <code>*italic*</code> for <em>italic text</em>
                </li>
                <li>
                  <code># Heading</code> for headings
                </li>
                <li>
                  <code>[link](url)</code> for links
                </li>
                <li>
                  <code>![alt](image-url)</code> for images
                </li>
              </ul>
            </div>
          </div>

          {/* Status */}
          <div>
            <label
              htmlFor="status"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Status
            </label>
            <select
              id="status"
              name="status"
              className="input-field"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="draft">Draft - Save for later</option>
              <option value="published">Published - Make it public</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between border-t border-gray-200 pt-6">
            <div className="flex items-center gap-x-4">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="btn-secondary"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={handlePublish}
                className="btn-primary"
              >
                Publish
              </button>
            </div>

            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? (
                <div
                  className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                  role="status"
                >
                  <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                    Loading...
                  </span>
                </div>
              ) : formData.status === 'published' ? (
                'Publish Post'
              ) : (
                'Save Draft'
              )}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
