export default function StudyCircles() {
  return (
    <div className="flex-1 p-6 space-y-4">
      <h2 className="text-2xl font-bold">Study Circles</h2>
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <h3 className="font-bold">CS 101 Study Group</h3>
        <p className="text-sm text-slate-500">Every Tuesday at 6 PM in the Library</p>
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
        <h3 className="font-bold">History Seminar Prep</h3>
        <p className="text-sm text-slate-500">Thursday nights at 8 PM, Student Lounge</p>
      </div>
    </div>
  );
}
