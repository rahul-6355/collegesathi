import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCollegeById } from '../api';
import { useCompareStore } from '../store/compareStore';
import { MapPin, Star, IndianRupee, Trophy, GraduationCap, Check, Plus, Calendar, Building, CheckCircle } from 'lucide-react';

export default function CollegeDetail() {
  const { id } = useParams();
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);

  const { selectedColleges, addCollege, removeCollege } = useCompareStore();
  const isSelected = college ? selectedColleges.some((c) => (c.id || c.id) === (college.id || college.id)) : false;

  useEffect(() => {
    const fetchCollege = async () => {
      try {
        const res = await getCollegeById(id);
        setCollege(res.data);
      } catch (error) {
        console.error('Failed to fetch college:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCollege();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 animate-pulse max-w-5xl">
        <div className="h-64 bg-gray-200 rounded-3xl mb-8"></div>
        <div className="h-10 w-3/4 bg-gray-200 rounded mb-4"></div>
        <div className="h-4 w-1/2 bg-gray-200 rounded mb-12"></div>
        <div className="h-48 bg-gray-200 rounded-2xl mb-8"></div>
      </div>
    );
  }

  if (!college) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">College Not Found</h2>
        <p className="mt-2 text-gray-500 mb-6">The college you are looking for does not exist.</p>
        <Link to="/colleges" className="text-indigo-600 font-medium hover:underline">
          &larr; Back to Colleges
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="relative h-80 md:h-[400px] w-full bg-gray-900">
        <img
          src={college.image_url}
          alt={college.name}
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        
        <div className="container mx-auto px-4 h-full relative flex items-end pb-8 max-w-5xl">
          <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex-1">
              <div className="flex gap-2 mb-3">
                <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white border border-white/10">
                  {college.type}
                </span>
                <span className="flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                  <Star size={12} className="fill-white" />
                  {college.rating.toFixed(1)}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">{college.name}</h1>
              <div className="flex items-center gap-2 text-gray-300 text-sm md:text-base">
                <MapPin size={16} />
                <span>{college.location}, {college.state}</span>
              </div>
            </div>
            
            <button
              onClick={() => isSelected ? removeCollege(college.id || college.id) : addCollege(college)}
              className={`flex-shrink-0 flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all shadow-lg ${
                isSelected 
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                  : 'bg-white text-gray-900 hover:bg-gray-100'
              }`}
            >
              {isSelected ? (
                <>
                  <Check size={18} /> Added to Compare
                </>
              ) : (
                <>
                  <Plus size={18} /> Add to Compare
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 leading-relaxed text-gray-600">
              <p>{college.overview}</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-100">
                <div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-1">
                    <Calendar size={16} /> Established
                  </div>
                  <p className="font-semibold text-gray-900">{college.established_year}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-1">
                    <Building size={16} /> Type
                  </div>
                  <p className="font-semibold text-gray-900">{college.type}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-1">
                    <IndianRupee size={16} /> Avg Fees
                  </div>
                  <p className="font-semibold text-gray-900">{(college.fees_per_year / 100000).toFixed(1)}L / yr</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-1">
                    <GraduationCap size={16} /> Courses
                  </div>
                  <p className="font-semibold text-gray-900">{college.courses?.length || 0}</p>
                </div>
              </div>
            </div>
          </section>

          {college.facilities && college.facilities.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Campus Facilities</h2>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                  {college.facilities.map((facility, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-medium leading-relaxed">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Courses Offered</h2>
            <div className="space-y-4">
              {college.courses?.map((course) => (
                <div key={course.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h3 className="font-bold text-gray-900">{course.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{course.duration}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Fees</p>
                    <p className="font-bold text-indigo-600 flex items-center sm:justify-end">
                      <IndianRupee size={16} />
                      {(course.fees / 100000).toFixed(2)} Lakhs
                    </p>
                  </div>
                </div>
              ))}
              {college.courses?.length === 0 && <p className="text-gray-500">No courses listed.</p>}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Student Reviews</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {college.reviews?.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-gray-900">{review.reviewer_name}</h4>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-gray-300"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                  <p className="text-xs text-gray-400 mt-4 text-right">Class of {review.year}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-900 to-indigo-800 p-6 rounded-2xl text-white shadow-lg sticky top-24">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Trophy size={20} className="text-amber-400" />
              Placement Stats
            </h3>
            
            <div className="space-y-6">
              {college.placements?.map((placement) => (
                <div key={placement.id} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
                  <div className="flex justify-between text-sm text-indigo-200 mb-3">
                    <span>Year {placement.year}</span>
                    <span className="font-semibold text-emerald-400">{placement.placement_percent}% Placed</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-indigo-300 mb-1">Average</p>
                      <p className="text-xl font-bold">{placement.avg_package} LPA</p>
                    </div>
                    <div>
                      <p className="text-xs text-indigo-300 mb-1">Highest</p>
                      <p className="text-xl font-bold">{placement.highest_package} LPA</p>
                    </div>
                  </div>
                </div>
              ))}
              {college.placements?.length === 0 && <p className="text-indigo-200 text-sm">No placement data available.</p>}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
