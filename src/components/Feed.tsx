import { ArrowBigUp, MessageCircle, Heart, Trash2, Flag, Bookmark, Share2, MoreVertical } from 'lucide-react';
import { useEffect, useState, useRef, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { Post, Comment } from '../types';
import { IntroCard } from './ui/IntroCard';
import { Skeleton } from './ui/Skeleton';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [newComments, setNewComments] = useState<Record<string, string>>({});
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [showOptions, setShowOptions] = useState<string | null>(null);

  const tabs = ['My Campus', 'Everywhere', 'Following'];
  const tags = ['MachineLearning', 'GlobalPolitics', 'Architecture', 'Blockchain', 'PublicHealth'];
  const moods = ['vent', 'gossip', 'question', 'win', 'general'];
  const [activeTab, setActiveTab] = useState('Everywhere');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostMood, setNewPostMood] = useState('general');
  const [newPostImage, setNewPostImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const moodStyles: Record<string, string> = {
    vent: 'border-l-4 border-l-red-500',
    gossip: 'border-l-4 border-l-yellow-500',
    question: 'border-l-4 border-l-blue-500',
    win: 'border-l-4 border-l-green-500',
    general: 'border-l-4 border-l-slate-200',
  };

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setCurrentUser(user));

    async function fetchPosts() {
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Missing Supabase env vars');
        return;
      }
      setLoading(true);
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('timestamp', { ascending: false });
      
      if (error) console.error(error);
      else setPosts(data as Post[]);
      setLoading(false);
    }
    fetchPosts();

    const channel = supabase
      .channel('public:posts')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'posts' }, payload => {
        setPosts(prev => [payload.new as Post, ...prev]);
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'posts' }, payload => {
        setPosts(prev => prev.filter(p => p.id !== payload.old.id));
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredPosts = posts.filter(p => {
    if (activeTab === 'Everywhere') {
      if (selectedTag && p.subjectTag !== selectedTag) return false;
      if (selectedMood && p.moodTag !== selectedMood) return false;
      return true;
    }
    return true;
  });

  const handleDelete = async (postId: string) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    
    const { error } = await supabase.from('posts').delete().eq('id', postId);
    if (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post');
    }
  };

  const handleReport = async (postId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert('Please sign in');
    await supabase.from('reports').insert({ post_id: postId, user_id: user.id, reason: 'Inappropriate content' });
    alert('Post reported');
  };

  const handleBookmark = async (postId: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert('Please sign in');
    await supabase.from('bookmarks').insert({ post_id: postId, user_id: user.id });
    alert('Post bookmarked');
  };
  
  const handleShare = (postId: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
    alert('Link copied to clipboard');
  };

  const handleLike = async (postId: string) => {
    if (!currentUser) return;
    
    // Check if already liked
    const { data: existingLike } = await supabase
      .from('likes')
      .select('id')
      .eq('post_id', postId)
      .eq('user_id', currentUser.id)
      .single();

    if (existingLike) {
        await supabase.from('likes').delete().eq('id', existingLike.id);
        toast.success('Unliked');
    } else {
        await supabase.from('likes').insert({ post_id: postId, user_id: currentUser.id });
        toast.success('Liked');
    }
    // Refresh posts to update UI
    // fetchPosts(); // This might be slow, maybe optimistic update is better, but let's stick to this for now.
  };

  const fetchComments = async (postId: string) => {
    const { data, error } = await supabase
      .from('comments')
      .select('*, author:profiles(*)')
      .eq('post_id', postId)
      .order('created_at', { ascending: true });
    if (data) setComments(prev => ({ ...prev, [postId]: data as Comment[] }));
  };

  const handleCreateComment = async (postId: string) => {
    if (!newComments[postId]) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert('Please sign in');
    
    const commentContent = newComments[postId];
    await supabase.from('comments').insert({
      post_id: postId,
      user_id: user.id,
      content: commentContent
    });
    
    // Parse mentions
    const mentionRegex = /@(\w+)/g;
    const mentions = [...commentContent.matchAll(mentionRegex)];
    for (const match of mentions) {
        const username = match[1];
        const { data: mentionedUser } = await supabase
            .from('profiles')
            .select('id')
            .eq('username', username)
            .single();
        
        if (mentionedUser) {
            await supabase.from('notifications').insert({
                user_id: mentionedUser.id,
                message: `${user.user_metadata?.username || 'Someone'} mentioned you in a comment`,
                post_id: postId
            });
        }
    }

    setNewComments(prev => ({ ...prev, [postId]: '' }));
    fetchComments(postId);
  };

  const handleCreatePost = async () => {
    if (!newPostTitle.trim() || (!newPostContent.trim() && !newPostImage)) {
        alert('Please provide a title and either content or an image');
        return;
    }
    
    setIsSubmitting(true);
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        alert('Please sign in to post');
        setIsSubmitting(false);
        return;
    }

    let imageUrls = [];
    if (newPostImage) {
        const fileExt = newPostImage.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
            .from('post-images')
            .upload(fileName, newPostImage);
        
        if (uploadError) {
            alert(`Failed to upload image: ${uploadError.message}`);
            setIsSubmitting(false);
            return;
        }
        
        const { data: urlData } = supabase.storage.from('post-images').getPublicUrl(fileName);
        imageUrls = [urlData.publicUrl];
    }

    const { data, error } = await supabase
      .from('posts')
      .insert([
        { 
            title: newPostTitle, 
            content: newPostContent, 
            mood_tag: newPostMood, 
            author_id: user.id,
            media_urls: imageUrls
        }
      ])
      .select()
      .single();

    setIsSubmitting(false);

    if (error) {
      console.error('Error creating post:', error);
      console.error('Full Error Details:', JSON.stringify(error, null, 2));
      alert(`Failed to create post: ${error.message}. Check console for details.`);
      return;
    }

    setPosts([data as unknown as Post, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setNewPostImage(null);
    setPreviewUrl(null);
  };

  return (
    <section className="flex-1 p-6 flex flex-col gap-6">
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 dark:bg-slate-900">
        <input
            value={newPostTitle}
            onChange={(e) => setNewPostTitle(e.target.value)}
            placeholder="Title"
            className="w-full p-2 mb-2 rounded bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400"
        />
        <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder="Content"
            className="w-full p-2 mb-2 rounded bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400"
        />
        <input 
            type="file" 
            accept="image/*" 
            onChange={(e) => {
                if (previewUrl) URL.revokeObjectURL(previewUrl);
                if (e.target.files && e.target.files[0]) {
                    const file = e.target.files[0];
                    setNewPostImage(file);
                    setPreviewUrl(URL.createObjectURL(file));
                } else {
                    setNewPostImage(null);
                    setPreviewUrl(null);
                }
            }}
            className="mb-2"
        />
        {previewUrl && (
            <div className="mb-2">
                <img src={previewUrl} alt="Preview" className="h-20 rounded-lg" />
            </div>
        )}
        <select value={newPostMood} onChange={(e) => setNewPostMood(e.target.value)} className="p-2 mb-2 rounded bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
            {moods.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <button 
            onClick={handleCreatePost} 
            disabled={isSubmitting || !newPostTitle.trim() || (!newPostContent.trim() && !newPostImage)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg disabled:bg-slate-400"
        >
            {isSubmitting ? 'Posting...' : 'Post'}
        </button>
      </div>
      <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 mb-2">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-bold ${activeTab === tab ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500'}`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-lg mb-1">Daily Challenge</h3>
        <p className="text-sm opacity-90 mb-4">What's one thing that confused you in class this week?</p>
        <button className="bg-white text-indigo-600 px-4 py-1.5 rounded-lg text-xs font-bold">Post Challenge</button>
      </div>

      {activeTab === 'Everywhere' && (
        <div className="flex flex-col gap-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button 
              onClick={() => setSelectedTag(null)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold ${!selectedTag ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 dark:text-slate-300'}`}
            >
              All Topics
            </button>
            {tags.map(tag => (
              <button 
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold ${selectedTag === tag ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 dark:text-slate-300'}`}
              >
                #{tag}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button 
              onClick={() => setSelectedMood(null)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold ${!selectedMood ? 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800 dark:text-slate-300'}`}
            >
              All Moods
            </button>
            {moods.map(mood => (
              <button 
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize ${selectedMood === mood ? 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800 dark:text-slate-300'}`}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Skeleton className="w-10 h-10 rounded-full" />
              <Skeleton className="w-24 h-4" />
            </div>
            <Skeleton className="w-full h-6 mb-2" />
            <Skeleton className="w-3/4 h-4 mb-4" />
            <div className="flex gap-6 pt-4">
              <Skeleton className="w-16 h-4" />
              <Skeleton className="w-16 h-4" />
            </div>
          </div>
        ))
      ) : filteredPosts.map(post => (
        <div key={post.id} className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm ${post.moodTag ? moodStyles[post.moodTag] : 'border-l-4 border-l-transparent'}`}>
          <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-3">
               <IntroCard user={post.author} />
             </div>
             {currentUser?.id === post.author.id && (
               <button onClick={() => handleDelete(post.id)} className="text-slate-400 hover:text-red-500">
                 <Trash2 className="w-4 h-4" />
               </button>
             )}
             <div className="relative">
                <button onClick={() => setShowOptions(showOptions === post.id ? null : post.id)} className="text-slate-400 hover:text-slate-600">
                  <MoreVertical className="w-5 h-5" />
                </button>
                {showOptions === post.id && (
                  <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg z-10 p-2 text-sm">
                    <button onClick={() => handleReport(post.id)} className="block w-full text-left p-2 hover:bg-slate-100 dark:hover:bg-slate-800 flex gap-2"><Flag className="w-4 h-4"/> Report</button>
                    <button onClick={() => handleBookmark(post.id)} className="block w-full text-left p-2 hover:bg-slate-100 dark:hover:bg-slate-800 flex gap-2"><Bookmark className="w-4 h-4"/> Save</button>
                    <button onClick={() => handleShare(post.id)} className="block w-full text-left p-2 hover:bg-slate-100 dark:hover:bg-slate-800 flex gap-2"><Share2 className="w-4 h-4"/> Share</button>
                  </div>
                )}
             </div>
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">{post.title}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">{post.content}</p>
          {post.mediaUrls && post.mediaUrls.length > 0 && (
             <img src={post.mediaUrls[0]} alt="Post media" className="mb-4 rounded-lg max-h-60" />
          )}
          <div className="text-xs text-slate-400 mb-4">{post.created_at ? formatDistanceToNow(new Date(post.created_at), { addSuffix: true }) : 'Just now'}</div>
          <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-800 pt-4">
            <div className="flex gap-6">
              <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium font-mono"><ArrowBigUp className="w-4 h-4 text-orange-500"/> {post.upvotes} Upvotes</span>
              <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium font-mono"><MessageCircle className="w-4 h-4 text-indigo-500"/> {post.responses} Responses</span>
              <button onClick={() => handleLike(post.id)} className="flex items-center gap-1.5 text-xs text-slate-500 font-medium font-mono hover:text-red-500"><Heart className="w-4 h-4"/> Like</button>
              <button onClick={() => handleShare(post.id)} className="flex items-center gap-1.5 text-xs text-slate-500 font-medium font-mono hover:text-blue-500"><Share2 className="w-4 h-4"/> Share</button>
            </div>
            <button className="text-xs font-bold text-indigo-600 hover:underline">Help solve challenge &rarr;</button>
          </div>
          <div className="mt-4 border-t pt-4">
             {comments[post.id]?.map(comment => (
                <div key={comment.id} className="text-sm mb-2">
                   <strong>{comment.author.name}</strong>: {comment.content}
                </div>
             ))}
             <div className="flex gap-2">
                <input 
                  value={newComments[post.id] || ''}
                  onChange={(e) => setNewComments(prev => ({...prev, [post.id]: e.target.value}))}
                  placeholder="Add a comment..."
                  className="flex-1 p-2 rounded bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400"
                />
                <button onClick={() => handleCreateComment(post.id)} className="bg-indigo-600 text-white px-4 rounded">Send</button>
             </div>
          </div>
        </div>
      ))}
      
      {posts.length === 0 && <div className="text-slate-500 p-6">No posts yet. Be the first to start a challenge!</div>}
    </section>
  );
}