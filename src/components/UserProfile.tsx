import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from './ui/Button';
import { ProfileEditor } from './ProfileEditor';

export default function UserProfile({ userId }: { userId: string }) {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [activity, setActivity] = useState({ posts: 0, comments: 0 });

  useEffect(() => {
    async function fetchProfileData() {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*, study_circles:study_circle_members(study_circle:study_circles(id, name))')
        .eq('id', userId)
        .single();
      
      if (profileData) {
          setProfile({
              ...profileData,
              study_circles: profileData.study_circles.map((scm: any) => scm.study_circle)
          });
      }

      const { count: postCount } = await supabase
        .from('posts')
        .select('id', { count: 'exact', head: true })
        .eq('author_id', userId);
      
      const { count: commentCount } = await supabase
        .from('comments')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', userId);

      setActivity({ posts: postCount || 0, comments: commentCount || 0 });
      setLoading(false);
    }
    fetchProfileData();
  }, [userId]);

  const badges = [];
  if (activity.posts + activity.comments > 10) badges.push({ name: 'Top Contributor', color: 'bg-indigo-100 text-indigo-800' });
  if (activity.posts > 5) badges.push({ name: 'Research Mentor', color: 'bg-emerald-100 text-emerald-800' });
  if (activity.comments > 5) badges.push({ name: 'Community Leader', color: 'bg-amber-100 text-amber-800' });

  if (loading) return <div>Loading...</div>;
  if (!profile) return <div>Profile not found</div>;

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-900">{profile.name}</h2>
      <p className="text-sm text-slate-700">{profile.bio}</p>
      <div className="mt-4 text-sm text-slate-800">
        <p>Institution: <span className="font-medium text-slate-900">{profile.institution || 'N/A'}</span></p>
        <p>Academic Interests: <span className="font-medium text-slate-900">{profile.academic_interests || 'N/A'}</span></p>
        <p>Reputation Score: <span className="font-medium text-slate-900">{profile.reputation_score}</span></p>
        <p className="mt-2 font-bold">Joined Study Circles:</p>
        <div className="flex gap-2 mt-1">
             {profile.study_circles?.length > 0 ? profile.study_circles.map((sc: any) => <span key={sc.id} className="px-2 py-1 bg-slate-100 rounded-full text-xs text-slate-700">{sc.name}</span>) : 'None'}
        </div>
        <div className="flex gap-2 mt-2">
            {badges.map(b => <span key={b.name} className={`px-2 py-1 rounded-full text-xs font-bold ${b.color}`}>{b.name}</span>)}
        </div>
      </div>
      <Button onClick={() => setIsEditing(true)} className="mt-4">Edit Profile</Button>
      {isEditing && (
        <ProfileEditor 
          userId={userId} 
          initialData={profile} 
          onClose={() => setIsEditing(false)} 
          onSave={() => {
            setIsEditing(false);
            window.location.reload(); // Refresh to fetch updated data
          }}
        />
      )}
    </div>
  );
}
