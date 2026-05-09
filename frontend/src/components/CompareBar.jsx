import { useCompareStore } from '../store/compareStore';
import { Link, useLocation } from 'react-router-dom';
import { X, Scale, ArrowRight } from 'lucide-react';

export default function CompareBar() {
  const { selectedColleges, removeCollege, clearCompare } = useCompareStore();
  const location = useLocation();

  if (selectedColleges.length < 2 || location.pathname === '/compare') {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-indigo-100 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <Scale size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Compare Colleges</p>
              <p className="text-xs text-gray-500">{selectedColleges.length} out of 3 selected</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {selectedColleges.map((college) => (
              <div key={college.id || college.id} className="relative flex items-center justify-between gap-2 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 w-32 md:w-48">
                <span className="text-xs font-medium text-gray-700 truncate">{college.name}</span>
                <button
                  onClick={() => removeCollege(college.id || college.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            {selectedColleges.length < 3 && (
              <div className="flex items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50/50 px-3 py-1.5 w-32 md:w-48 text-xs text-gray-400">
                Add another...
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={clearCompare}
              className="text-sm font-medium text-gray-500 hover:text-gray-700"
            >
              Clear All
            </button>
            <Link
              to="/compare"
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-all hover:shadow-md"
            >
              Compare Now
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
