import { Link } from 'react-router-dom';
import { MapPin, Star, IndianRupee, BookOpen, Plus, Check } from 'lucide-react';
import { useCompareStore } from '../store/compareStore';

export default function CollegeCard({ college }) {
  const { selectedColleges, addCollege, removeCollege } = useCompareStore();
  const id = college.id || college.id;
  const isSelected = selectedColleges.some((c) => (c.id || c.id) === id);

  const handleCompareClick = (e) => {
    e.preventDefault(); 
    if (isSelected) {
      removeCollege(id);
    } else {
      addCollege(college);
    }
  };

  return (
    <Link to={`/colleges/${id}`} className="group relative flex flex-col rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="relative h-48 w-full overflow-hidden bg-gray-200">
        <img
          src={college.image_url}
          alt={college.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-gray-800 shadow-sm">
            {college.type}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
            <Star size={12} className="fill-white" />
            {college.rating.toFixed(1)}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{college.name}</h3>
        
        <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
          <MapPin size={16} className="text-gray-400" />
          <span className="line-clamp-1">{college.location}, {college.state}</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-y-3 gap-x-2 text-sm border-t border-gray-100 pt-4 flex-1">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Fees (Per Year)</p>
            <p className="flex items-center font-semibold text-gray-900">
              <IndianRupee size={14} className="mr-0.5" />
              {(college.fees_per_year / 100000).toFixed(1)}L
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Top Course</p>
            <p className="flex items-center font-semibold text-gray-900 line-clamp-1">
              <BookOpen size={14} className="mr-1.5 text-gray-400" />
              {college.courses && college.courses.length > 0 ? 'B.Tech' : 'N/A'}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">View Details &rarr;</span>
          <button
            onClick={handleCompareClick}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              isSelected 
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-indigo-600 hover:border-indigo-200'
            }`}
          >
            {isSelected ? (
              <>
                <Check size={14} /> Added
              </>
            ) : (
              <>
                <Plus size={14} /> Compare
              </>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}
