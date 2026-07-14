import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from './ui/Button';
import { InstitutionSelector } from './ui/InstitutionSelector';
import toast from 'react-hot-toast';

interface ProfileEditorProps {
  userId: string;
  initialData: {
    name: string;
    bio: string;
    institution: string;
    academic_interests: string;
  };
  onClose: () => void;
  onSave: () => void;
}

export function ProfileEditor({ userId, initialData, onClose, onSave }: ProfileEditorProps) {
  const [profile, setProfile] = useState(initialData);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        name: profile.name,
        bio: profile.bio,
        institution: profile.institution,
        academic_interests: profile.academic_interests
      })
      .eq('id', userId);

    setLoading(false);
    if (error) {
      toast.error('Error updating profile');
    } else {
      toast.success('Profile updated');
      onSave();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-xl">
        <h3 className="text-xl font-bold mb-4 text-slate-900">Edit Profile</h3>
        <input 
          value={profile.name} 
          onChange={e => setProfile({...profile, name: e.target.value})} 
          className="w-full p-3 mb-3 border border-slate-300 rounded-xl text-slate-900" 
          placeholder="Name" 
        />
        <textarea 
          value={profile.bio} 
          onChange={e => setProfile({...profile, bio: e.target.value})} 
          className="w-full p-3 mb-3 border border-slate-300 rounded-xl text-slate-900 h-24" 
          placeholder="Bio" 
        />
        <InstitutionSelector 
          value={profile.institution} 
          onChange={value => setProfile({...profile, institution: value})} 
        />
        <input 
          value={profile.academic_interests} 
          onChange={e => setProfile({...profile, academic_interests: e.target.value})} 
          className="w-full p-3 mb-4 border border-slate-300 rounded-xl text-slate-900" 
          placeholder="Academic Interests (e.g. AI, Physics)" 
        />
        <div className="flex justify-end gap-2">
          <Button onClick={onClose} variant="outline">Cancel</Button>
          <Button onClick={handleSave} disabled={loading}>{loading ? 'Saving...' : 'Save'}</Button>
        </div>
      </div>
    </div>
  );
}
