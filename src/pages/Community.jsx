import React, { useState, useEffect, useRef } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MessageCircle, Share2, MoreHorizontal, Send, Image as ImageIcon, Smile, X, Hash } from 'lucide-react'
import { supabase } from '../supabase'
import { useAuth } from '../context/AuthContext'
import { message } from 'antd'
import EmojiPicker from 'emoji-picker-react'

// Helper component for individual post to manage its own like/comment state
const PostItem = ({ post, user }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)

  useEffect(() => {
    // Check if user liked this post
    const checkLikeStatus = async () => {
       if (!user) {
         setIsLiked(false)
         return
       }
       const { data } = await supabase.from('post_likes').select('id').eq('user_id', user.id).eq('post_id', post.id).single()
       if (data) setIsLiked(true)
    }

    const fetchComments = async () => {
      const { data } = await supabase
        .from('comments')
        .select('*')
        .eq('post_id', post.id)
        .order('created_at', { ascending: true })
      
      setComments(data || [])
    }
    
    setLikeCount(post.likes_count || 0)
    checkLikeStatus()
    fetchComments()
  }, [post.id, user])

  const handleToggleLike = async () => {
    if (!user) {
      message.warning('登录后才能点赞哦')
      return
    }

    const prevLiked = isLiked
    const prevCount = likeCount
    
    setIsLiked(!prevLiked)
    setLikeCount(prevLiked ? prevCount - 1 : prevCount + 1)

    try {
      if (prevLiked) {
        await supabase.from('post_likes').delete().eq('user_id', user.id).eq('post_id', post.id)
      } else {
        await supabase.from('post_likes').insert([{ user_id: user.id, post_id: post.id }])
      }
    } catch (err) {
      console.error(err)
      setIsLiked(prevLiked)
      setLikeCount(prevCount)
    }
  }

  const handlePostComment = async () => {
    if (!user) {
       message.warning('登录后才能评论')
       return
    }
    if (!newComment.trim()) return

    setSubmittingComment(true)
    try {
      const userName = user.user_metadata?.full_name || '热心铲屎官'
      const userAvatar = 'bg-blue-200' 

      const { data, error } = await supabase
        .from('comments')
        .insert([{
            post_id: post.id,
            user_id: user.id,
            content: newComment,
            user_name: userName,
            user_avatar: userAvatar
        }])
        .select()
        .single()

      if (error) throw error
      
      setComments([...comments, data])
      setNewComment('')
      message.success('评论成功')
    } catch (err) {
      console.error(err)
      message.error('评论失败')
    } finally {
      setSubmittingComment(false)
    }
  }

  return (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card bg-white/80 rounded-[2rem] overflow-hidden"
    >
        <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${post.user_avatar || 'bg-gray-200'} rounded-full border border-white flex items-center justify-center font-bold text-gray-500`}>
                    {(post.user_name || '?')[0]}
                </div>
                <span className="font-bold text-text-main">{post.user_name || '匿名用户'}</span>
            </div>
            <button className="text-text-light hover:bg-gray-100 p-2 rounded-full transition-colors">
                <MoreHorizontal className="w-5 h-5" />
            </button>
        </div>
        
        {post.image_url && (
            <div className="w-full h-80 bg-gray-100 overflow-hidden relative group cursor-pointer">
                <img src={post.image_url} alt="Post" className="w-full h-full object-cover" />
            </div>
        )}

        <div className="p-6">
            <p className="text-text-main leading-relaxed mb-4 text-base whitespace-pre-wrap">
                {post.content}
            </p>
            {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.map((tag, idx) => (
                        <span key={idx} className="text-primary font-bold text-sm bg-primary/10 px-2 py-1 rounded-lg">
                            {tag}
                        </span>
                    ))}
                </div>
            )}
            
            <div className="flex items-center gap-6 border-t border-gray-100 pt-4">
                <button onClick={handleToggleLike} className="flex items-center gap-2 group">
                    <div className={`p-2 rounded-full group-hover:scale-110 transition-transform ${isLiked ? 'bg-red-50' : 'bg-gray-50'}`}>
                        <Heart className={`w-5 h-5 ${isLiked ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} />
                    </div>
                    <span className="font-bold text-text-light">{likeCount}</span>
                </button>
                <button className="flex items-center gap-2 group cursor-default">
                    <div className="p-2 bg-blue-50 rounded-full group-hover:scale-110 transition-transform">
                        <MessageCircle className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="font-bold text-text-light">{comments.length} 评论</span>
                </button>
            </div>

            {/* Comments Section */}
            <div className="mt-6 border-t border-gray-100 pt-6">
                    <div className="space-y-4 mb-6 max-h-60 overflow-y-auto custom-scrollbar">
                    {comments.length === 0 ? (
                        <p className="text-gray-400 text-center text-sm">暂无评论，快来抢沙发~</p>
                    ) : (
                        comments.map(comment => (
                            <div key={comment.id} className="flex gap-3">
                                <div className={`w-8 h-8 ${comment.user_avatar || 'bg-gray-200'} rounded-full flex-shrink-0 flex items-center justify-center text-xs`}>
                                    {(comment.user_name || '?')[0]}
                                </div>
                                <div className="flex-1 bg-gray-50 p-3 rounded-xl rounded-tl-none">
                                    <p className="text-xs font-bold text-gray-500 mb-1">{comment.user_name}</p>
                                    <p className="text-sm text-text-main">{comment.content}</p>
                                </div>
                            </div>
                        ))
                    )}
                    </div>
                    
                    <div className="flex gap-2 relative">
                        {!user && (
                        <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center backdrop-blur-[1px]">
                            <span className="text-xs font-bold text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">请先登录后评论</span>
                        </div>
                        )}
                        <input 
                        value={newComment}
                        onChange={e => setNewComment(e.target.value)}
                        placeholder={user ? "写下你的评论..." : "登录后评论..."}
                        disabled={!user}
                        className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 disabled:bg-gray-50"
                        onKeyDown={e => e.key === 'Enter' && handlePostComment()}
                        />
                        <button 
                        onClick={handlePostComment} 
                        disabled={submittingComment || !user}
                        className="p-2 bg-primary text-white rounded-full disabled:opacity-50 disabled:bg-gray-300"
                        >
                        <Send className="w-4 h-4" />
                        </button>
                    </div>
            </div>
        </div>
    </motion.div>
  )
}

const Community = () => {
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [newPostContent, setNewPostContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  
  // New Post State
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [showEmoji, setShowEmoji] = useState(false)
  const [showTagInput, setShowTagInput] = useState(false)
  const [tags, setTags] = useState([])
  const [currentTag, setCurrentTag] = useState('')
  const fileInputRef = useRef(null)

  // Fetch Posts
  const fetchPosts = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching posts:', error)
      message.error('加载动态失败')
    } else {
      setPosts(data || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  // Image Handler
  const handleImageSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
        if (file.size > 5 * 1024 * 1024) {
            message.error('图片大小不能超过 5MB')
            return
        }
        setSelectedImage(file)
        setImagePreview(URL.createObjectURL(file))
    }
  }

  // Tag Handler
  const handleAddTag = () => {
      if (currentTag && !tags.includes(currentTag)) {
          setTags([...tags, `#${currentTag}`])
          setCurrentTag('')
          setShowTagInput(false)
      }
  }

  // Handle Create Post
  const handleCreatePost = async () => {
    if (!user) {
      message.warning('请先登录再分享动态哦 🐱')
      return
    }
    if (!newPostContent.trim() && !selectedImage) {
      message.warning('写点什么再发布吧～')
      return
    }

    setSubmitting(true)
    try {
      let publicImageUrl = null

      // Upload Image
      if (selectedImage) {
          const fileExt = selectedImage.name.split('.').pop()
          const fileName = `${Math.random()}.${fileExt}`
          const filePath = `${user.id}/${fileName}`

          const { error: uploadError } = await supabase.storage
            .from('community')
            .upload(filePath, selectedImage)

          if (uploadError) throw uploadError

          const { data } = supabase.storage.from('community').getPublicUrl(filePath)
          publicImageUrl = data.publicUrl
      }

      const userName = user.user_metadata?.full_name || '热心铲屎官'
      const userAvatar = 'bg-blue-200' 

      const { error } = await supabase
        .from('posts')
        .insert([
          { 
            user_id: user.id, 
            content: newPostContent,
            user_name: userName,
            user_avatar: userAvatar,
            image_url: publicImageUrl,
            tags: tags,
            likes_count: 0
          }
        ])

      if (error) throw error

      message.success('发布成功！🎉')
      setNewPostContent('')
      setSelectedImage(null)
      setImagePreview(null)
      setTags([])
      fetchPosts() 
    } catch (error) {
      console.error('Error creating post:', error)
      message.error(error.message || '发布失败，请重试')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-2xl mx-auto">
            {/* Create Post Input */}
            <div className="glass rounded-3xl p-6 mb-12 flex gap-4 items-start relative z-20">
                {!user && (
                    <div className="absolute inset-0 bg-white/60 z-30 flex flex-col items-center justify-center backdrop-blur-sm gap-4 rounded-3xl">
                        <p className="font-bold text-gray-600 text-lg">登录后分享你的萌宠故事 🐱</p>
                        <a href="/login" className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all transform hover:scale-105">
                            去登录 / 注册
                        </a>
                    </div>
                )}
                <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0 border-2 border-white flex items-center justify-center overflow-hidden">
                    {user ? <span className="text-xl">😊</span> : <span className="text-gray-400">?</span>}
                </div>
                <div className="flex-1 flex flex-col gap-3">
                    <textarea 
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        placeholder="分享你和萌宠的故事..."
                        disabled={!user}
                        className="w-full bg-background-alt border-none rounded-2xl py-3 px-6 outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none h-24 disabled:bg-gray-50 disabled:text-gray-400"
                    />
                    
                    {/* Image Preview */}
                    {imagePreview && (
                        <div className="relative w-32 h-32 rounded-xl overflow-hidden group">
                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                            <button 
                                onClick={() => { setSelectedImage(null); setImagePreview(null) }}
                                className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 hover:bg-red-500"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    )}

                    {/* Tags Preview */}
                    {tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 text-sm text-primary font-bold">
                            {tags.map(tag => (
                                <span key={tag} className="bg-primary/10 px-2 py-0.5 rounded-lg">{tag}</span>
                            ))}
                        </div>
                    )}

                    <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                        <div className="flex items-center gap-2">
                             {/* Image Upload */}
                             <input 
                                type="file" 
                                accept="image/*" 
                                ref={fileInputRef} 
                                className="hidden" 
                                onChange={handleImageSelect}
                             />
                             <button 
                                onClick={() => fileInputRef.current?.click()}
                                className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title="添加图片"
                                disabled={!user}
                             >
                                 <ImageIcon className="w-5 h-5" />
                             </button>

                             {/* Emoji Picker */}
                             <div className="relative">
                                <button 
                                    onClick={() => setShowEmoji(!showEmoji)}
                                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    title="表情"
                                    disabled={!user}
                                >
                                    <Smile className="w-5 h-5" />
                                </button>
                                {showEmoji && (
                                    <div className="absolute top-10 left-0 z-50 shadow-xl">
                                        <EmojiPicker onEmojiClick={(emoji) => {
                                            setNewPostContent(prev => prev + emoji.emoji)
                                            setShowEmoji(false)
                                        }} width={300} height={400} />
                                    </div>
                                )}
                             </div>

                             {/* Tag Input */}
                             <div className="relative flex items-center">
                                <button 
                                    onClick={() => setShowTagInput(!showTagInput)}
                                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    title="添加话题"
                                    disabled={!user}
                                >
                                    <Hash className="w-5 h-5" />
                                </button>
                                {showTagInput && (
                                    <div className="absolute top-10 left-0 bg-white shadow-xl rounded-xl p-3 flex gap-2 z-50 border border-gray-100">
                                        <input 
                                            value={currentTag}
                                            onChange={e => setCurrentTag(e.target.value)}
                                            placeholder="输入话题..."
                                            className="border rounded-lg px-2 py-1 text-sm outline-none w-24"
                                            autoFocus
                                            onKeyDown={e => e.key === 'Enter' && handleAddTag()}
                                        />
                                        <button onClick={handleAddTag} className="text-primary font-bold text-sm">添加</button>
                                    </div>
                                )}
                             </div>
                        </div>

                        <button 
                            onClick={handleCreatePost}
                            disabled={submitting || !user}
                            className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {submitting ? '发布中...' : <><Send className="w-4 h-4" /> 发布</>}
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Feed */}
            <div className="space-y-8">
                {posts.map((post) => (
                    <PostItem key={post.id} post={post} user={user} />
                ))}
            </div>
            
            <div className="text-center mt-12 mb-20 text-text-light">
                - 已经到底啦 -
            </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Community
