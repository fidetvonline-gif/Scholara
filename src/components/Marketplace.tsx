import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from './ui/Button';
import toast from 'react-hot-toast';

export default function Marketplace() {
  const [items, setItems] = useState<any[]>([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    setLoading(true);
    // In a real app, this would be a real supabase call
    // const { data } = await supabase.from('marketplace').select('*');
    
    // Fallback demo data
    const demoData = [
      { id: 1, title: 'Calculus Textbook', description: 'Used, good condition', price: 20, category: 'Books' },
      { id: 2, title: 'Wireless Mouse', description: 'Logitech MX Master 3', price: 50, category: 'Gadgets' },
      { id: 3, title: 'Tutoring', description: 'Math 101 Help', price: 15, category: 'Services' },
    ];
    setItems(category === 'All' ? demoData : demoData.filter(i => i.category === category));
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, [category]);

  const handleAddItem = () => {
    toast.success('Feature: Add Item (Form Modal would open here)');
  };

  const handleContact = (item: any) => {
    toast.success(`Contacting seller for: ${item.title}`);
  };

  return (
    <div className="flex-1 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Marketplace</h2>
        <Button onClick={handleAddItem} variant="primary">Add Item</Button>
      </div>
      <div className="flex gap-2 mb-6">
        {['All', 'Books', 'Gadgets', 'Services'].map(c => (
          <div key={c}>
            <Button onClick={() => setCategory(c)} variant={category === c ? 'primary' : 'outline'}>{c}</Button>
          </div>
        ))}
      </div>
      {loading ? <div>Loading...</div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.description}</p>
              <p className="mt-2 font-bold">${item.price}</p>
              <Button className="mt-4 w-full" onClick={() => handleContact(item)}>Contact Seller</Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
