import { Home, Building, Book, ShoppingBag } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { name: 'Home Feed', icon: Home },
    { name: 'Campus Hub', icon: Building },
    { name: 'Study Circles', icon: Book },
    { name: 'Marketplace', icon: ShoppingBag },
    { name: 'Research', icon: Book },
    { name: 'Opportunities', icon: ShoppingBag },
    { name: 'Services', icon: Building },
    { name: 'Governance', icon: Home },
  ];

  return (
    <aside className="w-60 bg-white border-r border-slate-200 p-4 flex flex-col gap-1 shrink-0">
      <div className="mb-4 px-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Menu</span>
      </div>
      {menuItems.map(item => (
        <button
          key={item.name}
          onClick={() => setActiveTab(item.name)}
          className={`flex items-center gap-3 p-3 rounded-xl font-semibold transition-colors ${
            activeTab === item.name
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] ${
            activeTab === item.name ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
          }`}><item.icon className="w-3 h-3"/></span>
          {item.name}
        </button>
      ))}
      
      <div className="mt-8 mb-4 px-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Hubs</span>
      </div>
      <div className="flex items-center gap-3 p-2 border-l-4 border-orange-400 bg-orange-50/50 mb-2">
        <div className="w-8 h-8 rounded bg-orange-100 flex items-center justify-center font-bold text-orange-600 text-xs">FPU</div>
        <div className="text-xs font-bold truncate">Fed. Poly Ukana</div>
      </div>
      <div className="flex items-center gap-3 p-2 hover:bg-slate-50 transition-colors">
        <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-xs">UN</div>
        <div className="text-xs font-medium truncate">Uni. of Nairobi</div>
      </div>

      <div className="mt-auto p-4 bg-indigo-900 rounded-2xl text-white">
        <p className="text-xs font-bold mb-2">Scholara AI</p>
        <p className="text-[10px] text-indigo-200 leading-relaxed">I can summarize your study group notes or find peer mentors.</p>
        <button className="mt-3 w-full py-1.5 bg-indigo-500 rounded-lg text-[10px] font-bold">Ask Scholara</button>
      </div>
    </aside>
  );
}
