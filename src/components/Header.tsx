import { Search, Check, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
          <span className="text-white font-black text-xl">S</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-indigo-900">SCHOLARA</h1>
          <p className="text-[10px] uppercase tracking-widest font-semibold text-slate-400 -mt-1">The Global Student Network</p>
        </div>
      </div>

      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <input type="text" placeholder="Search campus hubs, challenges, or peers..." className="w-full bg-white border border-slate-200 rounded-full py-2 px-10 text-sm text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 transition-all" />
          <Search className="w-4 h-4 absolute left-4 top-2.5 text-slate-400" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <span className="text-sm font-bold flex items-center gap-1">
            Fidelis Emmanuel
            <span className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-[8px] text-white" title="Verified Student">
              <Check className="w-2 h-2" />
            </span>
          </span>
          <span className="text-xs text-slate-500">Federal Poly Ukana</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-indigo-500 overflow-hidden flex items-center justify-center font-bold text-indigo-700">FE</div>
      </div>
    </header>
  );
}
