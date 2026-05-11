import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Image as ImageIcon,
  Award,
  Map,
  Heart,
  MessageCircle,
  Share2,
  Medal,
  Video,
  MapPin,
  X,
  Send,
  Sparkles,
  Smile,
  Reply,
  Bot } from
'lucide-react';
import { Counter } from '../components/Counter';
import { topTravelers, travelStories, landmarks } from '../data/mockData';
interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  text: string;
  timeAgo: string;
  isAI?: boolean;
  replies?: Comment[];
}
interface Post {
  id: string;
  traveler: {
    name: string;
    avatar: string;
  };
  location: string;
  category: string;
  image?: string;
  video?: string;
  excerpt: string;
  likes: number;
  comments: number;
  date: string;
  liked?: boolean;
  commentList?: Comment[];
}
// AI Guide mock suggestions per landmark
const AI_SUGGESTIONS: Record<string, string> = {
  'Pyramids of Giza':
  'Best visited at sunrise (6-7 AM) to avoid crowds and heat. Consider hiring a licensed guide near the entrance for ~150 EGP.',
  'Luxor Temple':
  'The temple is magical after dark when fully illuminated. Combine with a Karnak Temple visit for a full day of history.',
  'Abu Simbel':
  "Don't miss the Sun Festival (Feb 22 & Oct 22) when sunlight illuminates the inner sanctuary statues.",
  'Karnak Temple':
  'Allow at least 3 hours. The Great Hypostyle Hall with its 134 columns is the highlight — visit early morning for best light.',
  'Siwa Oasis':
  'Stay at an eco-lodge for the authentic experience. Try the salt lake floating and Cleopatra’s spring at sunset.',
  'Al-Azhar Mosque':
  'Dress modestly (shoulders & knees covered). Free entry — explore the historic Khan El-Khalili bazaar nearby.'
};
const getAISuggestion = (location: string) =>
AI_SUGGESTIONS[location] ||
'Tut-Bot suggests booking ahead during peak season (Oct–Apr) and bringing sun protection year-round.';
export function Community() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = [
  'All',
  'Archaeological',
  'Religious',
  'Recreational',
  'Recent'];

  // Posts state (start with mock data, allow adding new)
  const [posts, setPosts] = useState<Post[]>(
    travelStories.map((s) => ({
      id: s.id.toString(),
      traveler: s.traveler,
      location: s.location,
      category: s.category,
      image: s.image,
      excerpt: s.excerpt,
      likes: s.likes,
      comments: s.comments,
      date: s.date,
      liked: false,
      commentList: []
    }))
  );
  const [expandedComments, setExpandedComments] = useState<Set<string>>(
    new Set()
  );
  const filteredPosts =
  activeFilter === 'All' || activeFilter === 'Recent' ?
  posts :
  posts.filter((p) => p.category === activeFilter);
  const handleAddPost = (newPost: Post) => {
    setPosts([newPost, ...posts]);
  };
  const handleToggleLike = (id: string) => {
    setPosts((prev) =>
    prev.map((p) =>
    p.id === id ?
    {
      ...p,
      liked: !p.liked,
      likes: p.liked ? p.likes - 1 : p.likes + 1
    } :
    p
    )
    );
  };
  const handleToggleComments = (id: string) => {
    setExpandedComments((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);else
      next.add(id);
      return next;
    });
  };
  const handleAddComment = (postId: string, text: string) => {
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      author: {
        name: 'You',
        avatar: topTravelers[0].avatar
      },
      text,
      timeAgo: 'Just now',
      replies: []
    };
    setPosts((prev) =>
    prev.map((p) =>
    p.id === postId ?
    {
      ...p,
      comments: p.comments + 1,
      commentList: [...(p.commentList || []), newComment]
    } :
    p
    )
    );
  };
  const handleAddReply = (postId: string, commentId: string, text: string) => {
    const newReply: Comment = {
      id: `r-${Date.now()}`,
      author: {
        name: 'You',
        avatar: topTravelers[0].avatar
      },
      text,
      timeAgo: 'Just now'
    };
    setPosts((prev) =>
    prev.map((p) =>
    p.id === postId ?
    {
      ...p,
      commentList: (p.commentList || []).map((c) =>
      c.id === commentId ?
      {
        ...c,
        replies: [...(c.replies || []), newReply]
      } :
      c
      )
    } :
    p
    )
    );
  };
  const handleAddAISuggestion = (postId: string, location: string) => {
    const newComment: Comment = {
      id: `ai-${Date.now()}`,
      author: {
        name: 'Tut-Bot AI',
        avatar: ''
      },
      text: getAISuggestion(location),
      timeAgo: 'Just now',
      isAI: true
    };
    setPosts((prev) =>
    prev.map((p) =>
    p.id === postId ?
    {
      ...p,
      comments: p.comments + 1,
      commentList: [...(p.commentList || []), newComment]
    } :
    p
    )
    );
    setExpandedComments((prev) => new Set(prev).add(postId));
  };
  return (
    <div className="pb-20">
      {/* Hero Strip */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden bg-navy">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Community Background"
            className="w-full h-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/80 to-navy" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
            
            Traveler <span className="text-gold">Community</span>
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.1
            }}
            className="text-white/70 text-lg max-w-2xl mx-auto mb-16">
            
            Connect with fellow explorers, share your Egyptian adventures, and
            discover hidden gems through the eyes of others.
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
            {
              icon: Users,
              label: 'Travelers',
              value: 12500,
              suffix: '+'
            },
            {
              icon: Map,
              label: 'Trips Shared',
              value: 45000,
              suffix: '+'
            },
            {
              icon: ImageIcon,
              label: 'Photos',
              value: 150000,
              suffix: '+'
            },
            {
              icon: Award,
              label: 'Badges Earned',
              value: 8500,
              suffix: '+'
            }].
            map((stat, idx) =>
            <motion.div
              key={idx}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.2 + idx * 0.1
              }}
              className="glass-dark rounded-2xl p-6 border border-white/10">
              
                <stat.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                <div className="text-3xl font-serif font-bold text-white mb-1">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-8">
            {/* Post Creator */}
            <PostCreator onPublish={handleAddPost} />

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {filters.map((filter) =>
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${activeFilter === filter ? 'bg-royal text-white shadow-md' : 'bg-white text-navy/60 hover:bg-sand/50 border border-sand'}`}>
                
                  {filter}
                </button>
              )}
            </div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {filteredPosts.map((post, idx) =>
              <PostCard
                key={post.id}
                post={post}
                idx={idx}
                isCommentsOpen={expandedComments.has(post.id)}
                onToggleLike={() => handleToggleLike(post.id)}
                onToggleComments={() => handleToggleComments(post.id)}
                onAddComment={(text) => handleAddComment(post.id, text)}
                onAddReply={(cid, text) => handleAddReply(post.id, cid, text)}
                onAskAI={() => handleAddAISuggestion(post.id, post.location)} />

              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <motion.div
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              className="bg-white rounded-[25px] p-6 shadow-soft border border-sand sticky top-28">
              
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-5 h-5 text-gold" />
                <h3 className="font-serif font-bold text-xl text-navy">
                  Top Explorers
                </h3>
              </div>

              <div className="space-y-4">
                {topTravelers.map((traveler, idx) =>
                <div
                  key={traveler.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-sand/30 transition-colors">
                  
                    <div className="relative">
                      <img
                      src={traveler.avatar}
                      alt={traveler.name}
                      className="w-12 h-12 rounded-full object-cover" />
                    
                      {idx < 3 &&
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                          <Medal
                        className={`w-3 h-3 ${idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-gray-400' : 'text-amber-600'}`} />
                      
                        </div>
                    }
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-navy text-sm">
                        {traveler.name}
                      </h4>
                      <p className="text-xs text-navy/50">
                        Level {traveler.level}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-gold bg-gold/10 px-2 py-1 rounded-md">
                        {traveler.badges} Badges
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <button className="w-full mt-4 py-3 border border-sand rounded-xl text-navy text-sm font-medium hover:bg-sand/30 transition-colors">
                View Full Leaderboard
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>);

}
// =====================================================
// POST CREATOR
// =====================================================
function PostCreator({ onPublish }: {onPublish: (post: Post) => void;}) {
  const [expanded, setExpanded] = useState(false);
  const [text, setText] = useState('');
  const [mediaPreview, setMediaPreview] = useState<{
    url: string;
    type: 'image' | 'video';
  } | null>(null);
  const [taggedLandmark, setTaggedLandmark] = useState<string>('');
  const [showLandmarkDropdown, setShowLandmarkDropdown] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const handleFile = (file: File, type: 'image' | 'video') => {
    if (file.size > 20 * 1024 * 1024) return;
    const url = URL.createObjectURL(file);
    setMediaPreview({
      url,
      type
    });
  };
  const handlePublish = () => {
    if (!text.trim() && !mediaPreview) return;
    const newPost: Post = {
      id: `post-${Date.now()}`,
      traveler: {
        name: 'You',
        avatar: topTravelers[0].avatar
      },
      location: taggedLandmark || 'Egypt',
      category: 'Recent',
      image: mediaPreview?.type === 'image' ? mediaPreview.url : undefined,
      video: mediaPreview?.type === 'video' ? mediaPreview.url : undefined,
      excerpt: text,
      likes: 0,
      comments: 0,
      date: 'Just now',
      liked: false,
      commentList: []
    };
    onPublish(newPost);
    setText('');
    setMediaPreview(null);
    setTaggedLandmark('');
    setExpanded(false);
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="bg-white rounded-[25px] shadow-soft border border-sand overflow-hidden">
      
      {!expanded ?
      <div className="p-6 flex gap-4 items-center">
          <img
          src={topTravelers[0].avatar}
          alt="You"
          className="w-12 h-12 rounded-full object-cover" />
        
          <button
          onClick={() => setExpanded(true)}
          className="flex-1 bg-sand/30 hover:bg-sand/50 transition-colors rounded-xl py-3 px-4 text-left text-navy/50 text-sm">
          
            What's on your mind?
          </button>
          <button
          onClick={() => {
            setExpanded(true);
            setTimeout(() => imageInputRef.current?.click(), 0);
          }}
          className="bg-royal text-white p-3 rounded-xl hover:bg-royal/90 transition-colors"
          aria-label="Add photo">
          
            <ImageIcon className="w-5 h-5" />
          </button>
        </div> :

      <div className="p-6 space-y-4">
          <div className="flex items-start gap-4">
            <img
            src={topTravelers[0].avatar}
            alt="You"
            className="w-12 h-12 rounded-full object-cover" />
          
            <div className="flex-1">
              <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              autoFocus
              placeholder="Share your Egyptian adventure..."
              className="w-full bg-sand/20 border-2 border-transparent focus:border-gold focus:bg-white rounded-xl py-3 px-4 focus:outline-none transition-colors resize-none text-navy placeholder:text-navy/40" />
            
            </div>
            <button
            onClick={() => {
              setExpanded(false);
              setText('');
              setMediaPreview(null);
              setTaggedLandmark('');
            }}
            className="text-navy/40 hover:text-navy"
            aria-label="Close">
            
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Media Preview */}
          {mediaPreview &&
        <div className="relative rounded-xl overflow-hidden border border-sand">
              {mediaPreview.type === 'image' ?
          <img
            src={mediaPreview.url}
            alt="Upload preview"
            className="w-full max-h-80 object-cover" /> :


          <video
            src={mediaPreview.url}
            controls
            className="w-full max-h-80" />

          }
              <button
            onClick={() => setMediaPreview(null)}
            className="absolute top-2 right-2 bg-navy/80 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-navy"
            aria-label="Remove media">
            
                <X className="w-4 h-4" />
              </button>
            </div>
        }

          {/* Tagged Landmark */}
          {taggedLandmark &&
        <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-3 py-1.5 rounded-lg text-sm font-medium">
              <MapPin className="w-3.5 h-3.5" /> {taggedLandmark}
              <button
            onClick={() => setTaggedLandmark('')}
            aria-label="Remove tag"
            className="hover:text-gold/70">
            
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
        }

          {/* Toolbar */}
          <div className="flex items-center justify-between pt-4 border-t border-sand">
            <div className="flex items-center gap-1">
              <button
              onClick={() => imageInputRef.current?.click()}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-sand/40 text-navy/70 text-sm transition-colors"
              aria-label="Add image">
              
                <ImageIcon className="w-4 h-4 text-green-600" />
                <span className="hidden sm:inline">Photo</span>
              </button>
              <button
              onClick={() => videoInputRef.current?.click()}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-sand/40 text-navy/70 text-sm transition-colors"
              aria-label="Add video">
              
                <Video className="w-4 h-4 text-red-500" />
                <span className="hidden sm:inline">Video</span>
              </button>
              <div className="relative">
                <button
                onClick={() => setShowLandmarkDropdown((s) => !s)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-sand/40 text-navy/70 text-sm transition-colors">
                
                  <MapPin className="w-4 h-4 text-royal" />
                  <span className="hidden sm:inline">Tag landmark</span>
                </button>
                <AnimatePresence>
                  {showLandmarkDropdown &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -5
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  exit={{
                    opacity: 0,
                    y: -5
                  }}
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-sand py-2 z-10 max-h-64 overflow-y-auto">
                  
                      {landmarks.map((l) =>
                  <button
                    key={l.id}
                    onClick={() => {
                      setTaggedLandmark(l.name);
                      setShowLandmarkDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-sand/30 flex items-center gap-2">
                    
                          <MapPin className="w-4 h-4 text-royal/60" />
                          <div>
                            <p className="text-sm font-medium text-navy">
                              {l.name}
                            </p>
                            <p className="text-xs text-navy/50">{l.region}</p>
                          </div>
                        </button>
                  )}
                    </motion.div>
                }
                </AnimatePresence>
              </div>
              <button
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-sand/40 text-navy/70 text-sm transition-colors"
              aria-label="Add emoji"
              onClick={() => setText(text + ' 🌟')}>
              
                <Smile className="w-4 h-4 text-amber-500" />
              </button>
            </div>

            <button
            onClick={handlePublish}
            disabled={!text.trim() && !mediaPreview}
            className="bg-gold text-white px-6 py-2 rounded-xl font-medium hover:bg-gold/90 hover:shadow-glow transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2">
            
              <Send className="w-4 h-4" /> Post
            </button>
          </div>

          <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f, 'image');
          }} />
        
          <input
          ref={videoInputRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f, 'video');
          }} />
        
        </div>
      }
    </motion.div>);

}
// =====================================================
// POST CARD
// =====================================================
interface PostCardProps {
  post: Post;
  idx: number;
  isCommentsOpen: boolean;
  onToggleLike: () => void;
  onToggleComments: () => void;
  onAddComment: (text: string) => void;
  onAddReply: (commentId: string, text: string) => void;
  onAskAI: () => void;
}
function PostCard({
  post,
  idx,
  isCommentsOpen,
  onToggleLike,
  onToggleComments,
  onAddComment,
  onAddReply,
  onAskAI
}: PostCardProps) {
  const [commentText, setCommentText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const handleSubmitComment = () => {
    if (!commentText.trim()) return;
    onAddComment(commentText);
    setCommentText('');
  };
  const handleSubmitReply = (cid: string) => {
    if (!replyText.trim()) return;
    onAddReply(cid, replyText);
    setReplyText('');
    setReplyingTo(null);
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true
      }}
      transition={{
        delay: idx * 0.05
      }}
      className="bg-white rounded-[25px] overflow-hidden shadow-soft border border-sand">
      
      <div className="p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={post.traveler.avatar}
            alt={post.traveler.name}
            className="w-10 h-10 rounded-full object-cover" />
          
          <div>
            <h4 className="font-medium text-navy text-sm">
              {post.traveler.name}
            </h4>
            <p className="text-xs text-navy/50">{post.date}</p>
          </div>
        </div>
        <span className="bg-sand px-3 py-1 rounded-lg text-xs font-medium text-navy/70 flex items-center gap-1">
          <MapPin className="w-3 h-3" /> {post.location}
        </span>
      </div>

      {(post.image || post.video) &&
      <div className="relative max-h-[480px] overflow-hidden bg-navy/5">
          {post.image ?
        <img
          src={post.image}
          alt={post.location}
          className="w-full max-h-[480px] object-cover" /> :


        <video src={post.video} controls className="w-full max-h-[480px]" />
        }
        </div>
      }

      <div className="p-5">
        {post.excerpt &&
        <p className="text-navy/80 text-sm mb-4 leading-relaxed whitespace-pre-wrap">
            {post.excerpt}
          </p>
        }

        <div className="flex items-center gap-2 border-t border-sand pt-4">
          <button
            onClick={onToggleLike}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${post.liked ? 'text-red-500 bg-red-50' : 'text-navy/50 hover:text-red-500 hover:bg-red-50'}`}
            aria-label={post.liked ? 'Unlike' : 'Like'}>
            
            <motion.span
              animate={
              post.liked ?
              {
                scale: [1, 1.3, 1]
              } :
              {
                scale: 1
              }
              }
              transition={{
                duration: 0.3
              }}>
              
              <Heart
                className={`w-5 h-5 ${post.liked ? 'fill-red-500' : ''}`} />
              
            </motion.span>
            {post.likes}
          </button>
          <button
            onClick={onToggleComments}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-navy/50 hover:text-royal hover:bg-royal/5 transition-colors">
            
            <MessageCircle className="w-5 h-5" /> {post.comments}
          </button>
          <button
            onClick={onAskAI}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-navy/50 hover:text-gold hover:bg-gold/5 transition-colors"
            title="Ask Tut-Bot AI for tips about this place">
            
            <Sparkles className="w-5 h-5" />
            <span className="hidden sm:inline">AI Guide</span>
          </button>
          <button className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-navy/50 hover:text-navy hover:bg-sand/40 transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>

        {/* Comments Section */}
        <AnimatePresence>
          {isCommentsOpen &&
          <motion.div
            initial={{
              opacity: 0,
              height: 0
            }}
            animate={{
              opacity: 1,
              height: 'auto'
            }}
            exit={{
              opacity: 0,
              height: 0
            }}
            className="overflow-hidden">
            
              <div className="border-t border-sand mt-4 pt-4 space-y-4">
                {/* Existing comments */}
                {(post.commentList || []).length === 0 ?
              <p className="text-xs text-navy/50 text-center py-2">
                    No comments yet. Be the first!
                  </p> :

              (post.commentList || []).map((c) =>
              <div key={c.id} className="space-y-2">
                      <div
                  className={`flex gap-3 ${c.isAI ? 'bg-gold/5 border border-gold/20 rounded-xl p-3' : ''}`}>
                  
                        {c.isAI ?
                  <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center shrink-0">
                            <Bot className="w-5 h-5 text-white" />
                          </div> :

                  <img
                    src={c.author.avatar}
                    alt={c.author.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0" />

                  }
                        <div className="flex-1 min-w-0">
                          <div
                      className={`${c.isAI ? '' : 'bg-sand/30 rounded-xl px-3 py-2'}`}>
                      
                            <p
                        className={`text-sm font-medium ${c.isAI ? 'text-gold' : 'text-navy'} flex items-center gap-1`}>
                        
                              {c.author.name}
                              {c.isAI &&
                        <span className="text-[10px] font-semibold bg-gold/20 text-gold px-1.5 py-0.5 rounded">
                                  AI GUIDE
                                </span>
                        }
                            </p>
                            <p className="text-sm text-navy/80 mt-0.5">
                              {c.text}
                            </p>
                          </div>
                          <div className="flex items-center gap-3 mt-1.5 pl-1 text-xs text-navy/50">
                            <span>{c.timeAgo}</span>
                            {!c.isAI &&
                      <button
                        onClick={() =>
                        setReplyingTo(
                          replyingTo === c.id ? null : c.id
                        )
                        }
                        className="flex items-center gap-1 hover:text-royal font-medium transition-colors">
                        
                                <Reply className="w-3 h-3" /> Reply
                              </button>
                      }
                          </div>

                          {/* Replies */}
                          {c.replies && c.replies.length > 0 &&
                    <div className="mt-3 space-y-2 pl-2 border-l-2 border-sand">
                              {c.replies.map((r) =>
                      <div key={r.id} className="flex gap-2">
                                  <img
                          src={r.author.avatar}
                          alt={r.author.name}
                          className="w-7 h-7 rounded-full object-cover shrink-0" />
                        
                                  <div className="flex-1">
                                    <div className="bg-sand/30 rounded-xl px-3 py-1.5">
                                      <p className="text-xs font-medium text-navy">
                                        {r.author.name}
                                      </p>
                                      <p className="text-xs text-navy/80">
                                        {r.text}
                                      </p>
                                    </div>
                                    <p className="text-[10px] text-navy/50 mt-1 pl-1">
                                      {r.timeAgo}
                                    </p>
                                  </div>
                                </div>
                      )}
                            </div>
                    }

                          {/* Reply Input */}
                          {replyingTo === c.id &&
                    <div className="mt-2 flex gap-2 items-center">
                              <img
                        src={topTravelers[0].avatar}
                        alt="You"
                        className="w-7 h-7 rounded-full object-cover" />
                      
                              <input
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) =>
                        e.key === 'Enter' && handleSubmitReply(c.id)
                        }
                        placeholder={`Reply to ${c.author.name}...`}
                        autoFocus
                        className="flex-1 bg-sand/30 rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
                      
                              <button
                        onClick={() => handleSubmitReply(c.id)}
                        disabled={!replyText.trim()}
                        className="text-royal hover:text-gold disabled:text-navy/30 transition-colors"
                        aria-label="Send reply">
                        
                                <Send className="w-4 h-4" />
                              </button>
                            </div>
                    }
                        </div>
                      </div>
                    </div>
              )
              }

                {/* Add comment */}
                <div className="flex gap-3 items-center pt-2">
                  <img
                  src={topTravelers[0].avatar}
                  alt="You"
                  className="w-9 h-9 rounded-full object-cover shrink-0" />
                
                  <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) =>
                  e.key === 'Enter' && handleSubmitComment()
                  }
                  placeholder="Write a comment..."
                  className="flex-1 bg-sand/30 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/30" />
                
                  <button
                  onClick={handleSubmitComment}
                  disabled={!commentText.trim()}
                  className="bg-royal text-white p-2 rounded-xl hover:bg-royal/90 disabled:opacity-40 transition-colors"
                  aria-label="Post comment">
                  
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </motion.div>);

}