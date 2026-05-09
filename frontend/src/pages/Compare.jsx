import { useEffect, useState } from 'react';
import { useCompareStore } from '../store/compareStore';
import { getCompareColleges } from '../api';
import { IndianRupee, MapPin, Star, X, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import SkeletonCard from '../components/SkeletonCard';

export default function Compare() {
  const { selectedColleges, removeCollege } = useCompareStore();
  const [collegesData, setCollegesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchColleges = async () => {
      if (selectedColleges.length === 0) {
        setLoading(false);
        return;
      }
      
      setLoading(true);
      try {
        const ids = selectedColleges.map(c => c.id || c.id);
        const res = await getCompareColleges(ids);
        setCollegesData(res.data);
      } catch (error) {
        console.error('Failed to fetch compare data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchColleges();
  }, [selectedColleges]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="h-10 w-64 bg-gray-200 animate-pulse rounded mb-12"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  if (selectedColleges.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center max-w-2xl">
        <div className="mx-auto w-20 h-20 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-6">
          <Info size={32} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">No Colleges Selected</h2>
        <p className="text-gray-500 text-lg mb-8">Add colleges to compare to see them side-by-side.</p>
        <Link to="/colleges" className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-indigo-700 transition-all hover:shadow-md">
          Browse Colleges
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Compare Colleges</h1>
      <p className="text-gray-500 mb-10">Side-by-side comparison of your selected colleges.</p>

      <div className="overflow-x-auto pb-8">
        <table className="w-full min-w-[800px] border-collapse bg-white rounded-2xl shadow-sm border border-gray-200 hidden md:table">
          <thead>
            <tr>
              <th className="p-6 text-left w-1/4 border-b border-r border-gray-200 bg-gray-50 rounded-tl-2xl">
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Features</span>
              </th>
              {collegesData.map((college, index) => (
                <th key={college.id} className={`p-6 text-left w-1/4 border-b border-gray-200 relative ${index !== collegesData.length - 1 ? 'border-r' : ''} ${index === collegesData.length - 1 ? 'rounded-tr-2xl' : ''}`}>
                  <button 
                    onClick={() => removeCollege(college.id)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 bg-white rounded-full p-1 border border-gray-200 shadow-sm transition-all"
                  >
                    <X size={14} />
                  </button>
                  <img src={college.image_url} alt={college.name} className="w-full h-32 object-cover rounded-xl mb-4 shadow-sm" />
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{college.name}</h3>
                  <Link to={`/colleges/${college.id}`} className="text-xs font-medium text-indigo-600 hover:underline mt-2 inline-block">
                    View full profile
                  </Link>
                </th>
              ))}
              {collegesData.length < 3 && (
                <th className="p-6 text-center w-1/4 border-b border-gray-200 bg-gray-50/50 rounded-tr-2xl">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl h-48 flex flex-col items-center justify-center text-gray-400">
                    <span className="text-sm font-medium">Add College</span>
                  </div>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-5 border-b border-r border-gray-200 font-semibold text-gray-700 bg-gray-50">Location</td>
              {collegesData.map((college, index) => (
                <td key={college.id} className={`p-5 border-b border-gray-200 ${index !== collegesData.length - 1 ? 'border-r' : ''}`}>
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <MapPin size={16} className="text-gray-400" />
                    {college.location}, {college.state}
                  </div>
                </td>
              ))}
              {collegesData.length < 3 && <td className="p-5 border-b border-gray-200 bg-gray-50/50"></td>}
            </tr>
            <tr>
              <td className="p-5 border-b border-r border-gray-200 font-semibold text-gray-700 bg-gray-50">Type</td>
              {collegesData.map((college, index) => (
                <td key={college.id} className={`p-5 border-b border-gray-200 ${index !== collegesData.length - 1 ? 'border-r' : ''}`}>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    {college.type}
                  </span>
                </td>
              ))}
              {collegesData.length < 3 && <td className="p-5 border-b border-gray-200 bg-gray-50/50"></td>}
            </tr>
            <tr>
              <td className="p-5 border-b border-r border-gray-200 font-semibold text-gray-700 bg-gray-50">Rating</td>
              {collegesData.map((college, index) => (
                <td key={college.id} className={`p-5 border-b border-gray-200 ${index !== collegesData.length - 1 ? 'border-r' : ''}`}>
                  <div className="flex items-center gap-1 font-bold text-gray-900">
                    <Star size={16} className="fill-amber-400 text-amber-400" />
                    {college.rating.toFixed(1)} <span className="text-sm font-normal text-gray-500">/ 5.0</span>
                  </div>
                </td>
              ))}
              {collegesData.length < 3 && <td className="p-5 border-b border-gray-200 bg-gray-50/50"></td>}
            </tr>
            <tr>
              <td className="p-5 border-b border-r border-gray-200 font-semibold text-gray-700 bg-gray-50">Fees (Per Year)</td>
              {collegesData.map((college, index) => (
                <td key={college.id} className={`p-5 border-b border-gray-200 ${index !== collegesData.length - 1 ? 'border-r' : ''}`}>
                  <div className="flex items-center font-bold text-gray-900">
                    <IndianRupee size={16} />
                    {(college.fees_per_year / 100000).toFixed(2)} Lakhs
                  </div>
                </td>
              ))}
              {collegesData.length < 3 && <td className="p-5 border-b border-gray-200 bg-gray-50/50"></td>}
            </tr>
            <tr>
              <td className="p-5 border-b border-r border-gray-200 font-semibold text-gray-700 bg-gray-50">Top Courses</td>
              {collegesData.map((college, index) => (
                <td key={college.id} className={`p-5 border-b border-gray-200 ${index !== collegesData.length - 1 ? 'border-r' : ''}`}>
                  <ul className="list-disc pl-4 space-y-1 text-sm text-gray-600">
                    {college.courses?.map(c => <li key={c.id}>{c.name}</li>)}
                    {college.courses?.length === 0 && <li>N/A</li>}
                  </ul>
                </td>
              ))}
              {collegesData.length < 3 && <td className="p-5 border-b border-gray-200 bg-gray-50/50"></td>}
            </tr>
            <tr>
              <td className="p-5 border-b border-r border-gray-200 font-semibold text-gray-700 bg-gray-50">Facilities</td>
              {collegesData.map((college, index) => (
                <td key={college.id} className={`p-5 border-b border-gray-200 ${index !== collegesData.length - 1 ? 'border-r' : ''} align-top`}>
                  <ul className="list-disc pl-4 space-y-1 text-sm text-gray-600">
                    {college.facilities?.map((f, i) => <li key={i}>{f}</li>)}
                    {(!college.facilities || college.facilities.length === 0) && <li>N/A</li>}
                  </ul>
                </td>
              ))}
              {collegesData.length < 3 && <td className="p-5 border-b border-gray-200 bg-gray-50/50"></td>}
            </tr>
            <tr>
              <td className="p-5 border-r border-gray-200 font-semibold text-gray-700 bg-gray-50 rounded-bl-2xl">Placement (Latest)</td>
              {collegesData.map((college, index) => {
                const p = college.placements?.[0];
                return (
                  <td key={college.id} className={`p-5 ${index !== collegesData.length - 1 ? 'border-r border-gray-200' : ''}`}>
                    {p ? (
                      <div className="space-y-2">
                        <div className="text-sm">
                          <span className="text-gray-500">Average:</span> <span className="font-bold text-gray-900">{p.avg_package} LPA</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-500">Highest:</span> <span className="font-bold text-emerald-600">{p.highest_package} LPA</span>
                        </div>
                        <div className="text-xs text-gray-400">({p.placement_percent}% placed in {p.year})</div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500">Data not available</span>
                    )}
                  </td>
                );
              })}
              {collegesData.length < 3 && <td className="p-5 bg-gray-50/50 rounded-br-2xl"></td>}
            </tr>
          </tbody>
        </table>

        <div className="md:hidden space-y-8">
          {collegesData.map((college) => (
            <div key={college.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden relative">
              <button 
                onClick={() => removeCollege(college.id)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 bg-white rounded-full p-1.5 shadow-sm z-10"
              >
                <X size={16} />
              </button>
              <img src={college.image_url} alt={college.name} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{college.name}</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500">Location</span>
                    <span className="font-medium text-gray-900">{college.location}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500">Type</span>
                    <span className="font-medium text-gray-900">{college.type}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500">Rating</span>
                    <span className="font-medium text-gray-900 flex items-center gap-1"><Star size={14} className="fill-amber-400 text-amber-400"/> {college.rating}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500">Fees</span>
                    <span className="font-medium text-gray-900 flex items-center"><IndianRupee size={14}/> {(college.fees_per_year / 100000).toFixed(2)}L</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500">Avg Package</span>
                    <span className="font-bold text-emerald-600">{college.placements?.[0]?.avg_package || 'N/A'} LPA</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-gray-500 block mb-2 font-medium">Facilities</span>
                    <ul className="list-disc pl-4 space-y-1 text-gray-600 text-sm">
                      {college.facilities?.slice(0, 5).map((f, i) => <li key={i}>{f}</li>)}
                      {college.facilities?.length > 5 && <li className="text-gray-400 list-none mt-2 text-xs">+ {college.facilities.length - 5} more</li>}
                      {(!college.facilities || college.facilities.length === 0) && <li>N/A</li>}
                    </ul>
                  </div>
                </div>
                <Link to={`/colleges/${college.id}`} className="mt-4 block w-full text-center py-2.5 bg-indigo-50 text-indigo-600 font-semibold rounded-xl">
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
