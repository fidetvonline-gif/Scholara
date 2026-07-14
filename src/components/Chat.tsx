import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from './ui/Button';

export default function Chat({ recipientId }: { recipientId: string }) {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setCurrentUser(user));
    
    async function fetchMessages() {
        const { data } = await supabase.from('messages').select('*').or(`and(sender_id.eq.${currentUser?.id},recipient_id.eq.${recipientId}),and(sender_id.eq.${recipientId},recipient_id.eq.${currentUser?.id})`).order('created_at', { ascending: true });
        if (data) setMessages(data);
    }
    if (currentUser) fetchMessages();
  }, [recipientId, currentUser]);

  const sendMessage = async () => {
    if (!newMessage) return;
    await supabase.from('messages').insert({ sender_id: currentUser.id, recipient_id: recipientId, content: newMessage });
    setNewMessage('');
  };

  return (
    <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto p-4">
            {messages.map(m => <div key={m.id} className={m.sender_id === currentUser.id ? 'text-right' : 'text-left'}>{m.content}</div>)}
        </div>
        <div className="p-4 flex gap-2">
            <input value={newMessage} onChange={e => setNewMessage(e.target.value)} className="flex-1 p-2 border" placeholder="Type a message..." />
            <Button onClick={sendMessage}>Send</Button>
        </div>
    </div>
  );
}
