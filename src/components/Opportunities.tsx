export default function Opportunities() {
  return (
    <div className="flex-1 p-6 space-y-4">
      <h2 className="text-2xl font-bold">Opportunities</h2>
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <h3 className="font-bold">Internship: Tech Corp</h3>
        <p className="text-sm text-slate-500">Applications open until Nov 1st.</p>
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <h3 className="font-bold">Graduate Assistantship</h3>
        <p className="text-sm text-slate-500">Check Departmental notice boards for details.</p>
      </div>
    </div>
  );
}
