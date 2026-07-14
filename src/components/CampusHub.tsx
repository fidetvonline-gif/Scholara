export default function CampusHub() {
  return (
    <div className="flex-1 p-6 space-y-4">
      <h2 className="text-2xl font-bold">Campus Hub</h2>
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <h3 className="font-bold">Student Union Announcements</h3>
        <p className="text-sm text-slate-500">Welcome to the semester! Check out the upcoming events.</p>
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <h3 className="font-bold">Important Dates</h3>
        <p className="text-sm text-slate-500">Midterms: Oct 15-20th</p>
      </div>
    </div>
  );
}
