import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { InstitutionSelector } from '../components/ui/InstitutionSelector';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [institution, setInstitution] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (isSignup: boolean) => {
    setLoading(true);
    if (isSignup) {
      if (!institution) {
        alert('Please select an institution.');
        setLoading(false);
        return;
      }
      const { error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          data: { institution }
        }
      });
      if (error) alert(error.message);
      else alert('Check your email for confirmation!');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <Card className="w-96">
        <h1 className="text-2xl font-bold mb-6">Welcome to Scholara</h1>
        <input 
          type="email" 
          placeholder="School Email" 
          className="w-full mb-4 p-2 border rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          className="w-full mb-4 p-2 border rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <InstitutionSelector value={institution} onChange={setInstitution} />
        <div className="flex gap-2">
          <Button onClick={() => handleAuth(false)} disabled={loading}>Login</Button>
          <Button variant="secondary" onClick={() => handleAuth(true)} disabled={loading}>Sign Up</Button>
        </div>
      </Card>
    </div>
  );
}
