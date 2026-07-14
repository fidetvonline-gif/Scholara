import { useState, useMemo, useEffect } from 'react';
import { Check, ChevronsUpDown, Search } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Institution {
  id: string;
  name: string;
}

interface InstitutionSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function InstitutionSelector({ value, onChange }: InstitutionSelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [institutions, setInstitutions] = useState<Institution[]>([]);

  useEffect(() => {
    async function fetchInstitutions() {
      const { data, error } = await supabase.from('institutions').select('id, name');
      if (data) setInstitutions(data);
      if (error) console.error('Error fetching institutions:', error);
    }
    fetchInstitutions();
  }, []);

  const filtered = useMemo(() => {
    return institutions.filter(inst => 
      inst.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, institutions]);

  const selectedInst = institutions.find(inst => inst.id === value);

  return (
    <div className="relative w-full mb-4">
      <button
        type="button"
        className="w-full flex items-center justify-between p-2 border rounded-lg bg-white"
        onClick={() => setOpen(!open)}
      >
        <span>{selectedInst ? selectedInst.name : 'Select Institution...'}</span>
        <ChevronsUpDown className="w-4 h-4 opacity-50" />
      </button>

      {open && (
        <div className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg">
          <div className="p-2 border-b flex items-center">
            <Search className="w-4 h-4 mr-2 opacity-50" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full focus:outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="max-h-60 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-2 text-sm text-slate-500">No institution found. Please contact support if you believe your institution should be listed.</div>
            ) : (
              filtered.map(inst => (
                <button
                  key={inst.id}
                  className="w-full text-left p-2 hover:bg-slate-100 flex items-center justify-between"
                  onClick={() => {
                    onChange(inst.id);
                    setOpen(false);
                    setSearch('');
                  }}
                >
                  {inst.name}
                  {value === inst.id && <Check className="w-4 h-4" />}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
