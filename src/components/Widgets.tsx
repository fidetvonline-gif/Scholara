export default function Widgets() {
  return (
    <aside className="w-72 bg-white border-l border-slate-200 p-6 flex flex-col gap-8 shrink-0">
      <div>
        <h4 className="text-sm font-black text-slate-800 uppercase mb-4 flex items-center justify-between">
          Active Circles
          <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">42 Live</span>
        </h4>
        <div className="space-y-3">
          <div className="p-3 bg-white border border-slate-200 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-50">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-800">Micro-Biology 101</span>
              <span className="text-[10px] text-slate-500">8 studying now</span>
            </div>
            <div className="w-6 h-6 rounded-full bg-red-400 animate-pulse"></div>
          </div>
          <div className="p-3 bg-white border border-slate-200 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-slate-50">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-800">Python for DS</span>
              <span className="text-[10px] text-slate-500">15 studying now</span>
            </div>
            <div className="w-6 h-6 rounded-full bg-indigo-200 group-hover:bg-indigo-600 transition-colors"></div>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-black text-slate-800 uppercase mb-4">Trending Subjects</h4>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">#MachineLearning</span>
          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">#GlobalPolitics</span>
          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">#Architecture</span>
          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">#Blockchain</span>
          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">#PublicHealth</span>
        </div>
      </div>

      <div className="mt-auto">
        <div className="p-4 rounded-3xl bg-gradient-to-br from-indigo-600 to-blue-500 text-white text-center shadow-xl shadow-blue-200">
          <p className="text-[10px] font-bold uppercase tracking-wider mb-2">Featured Event</p>
          <p className="text-xs font-bold mb-4">Digital Economy Workshop with DRID</p>
          <div className="flex items-center justify-center -space-x-2 mb-4">
            <div className="w-6 h-6 rounded-full border-2 border-indigo-600 bg-slate-200 overflow-hidden"></div>
            <div className="w-6 h-6 rounded-full border-2 border-indigo-600 bg-slate-300 overflow-hidden"></div>
            <div className="w-6 h-6 rounded-full border-2 border-indigo-600 bg-slate-400 overflow-hidden"></div>
            <div className="w-6 h-6 rounded-full border-2 border-indigo-600 bg-indigo-800 flex items-center justify-center text-[8px] font-bold">+120</div>
          </div>
          <button className="w-full py-2 bg-white text-indigo-600 rounded-xl font-bold text-[10px] uppercase">Join Livestream</button>
        </div>
      </div>
    </aside>
  );
}
