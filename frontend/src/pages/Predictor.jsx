import { useState } from 'react';
import { predictColleges } from '../api';
import { Search, MapPin, Star, Calculator, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Predictor() {
  const [exam, setExam] = useState('JEE_MAIN');
  const [category, setCategory] = useState('GENERAL');
  const [rank, setRank] = useState('');

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handlePredict = async (e) => {
    e.preventDefault();
    if (!rank || isNaN(parseInt(rank))) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const res = await predictColleges(exam, category, parseInt(rank));
      setResults(res.data);
    } catch (error) {
      console.error('Failed to predict:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="relative rounded-3xl overflow-hidden mb-12 bg-gradient-to-br from-indigo-50 via-white to-indigo-50/50 px-6 py-16 text-center border border-indigo-100 shadow-sm">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="mx-auto w-20 h-20 bg-white text-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-md border border-indigo-100">
            <Calculator size={40} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-950 mb-6 tracking-tight">JEE Rank Predictor</h1>
          <p className="text-lg md:text-xl text-indigo-900/80 font-medium max-w-2xl mx-auto leading-relaxed">
            Enter your rank to predict which colleges you are likely to get admission into based on historical cutoff data.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-1/3">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Enter Details</h2>

            <form onSubmit={handlePredict} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Exam Type</label>
                <select
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  <option value="JEE_MAIN">JEE Main</option>
                  <option value="JEE_ADVANCED">JEE Advanced</option>
                  <option value="MHT_CET">MHT CET</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  <option value="GENERAL">General</option>
                  <option value="OBC">OBC-NCL</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Rank</label>
                <input
                  type="number"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  placeholder="e.g. 15000"
                  required
                  min="1"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !rank}
                className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                {loading ? 'Predicting...' : 'Predict Colleges'}
              </button>
            </form>
          </div>
        </div>

        <div className="w-full lg:w-2/3">
          {loading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : !hasSearched ? (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-gray-50/50 rounded-3xl border border-dashed border-gray-200 text-center p-8">
              <Award size={48} className="text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-400">Ready to predict</h3>
              <p className="text-gray-400 mt-2">Fill the details on the left to see your eligible colleges.</p>
            </div>
          ) : results.length > 0 ? (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">Eligible Colleges</h3>
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold">
                  {results.length} Found
                </span>
              </div>
              <div className="space-y-4">
                {results.map((result, idx) => (
                  <Link to={`/colleges/${result.college.id}`} key={idx} className="block group bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-300 transition-all">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <img
                        src={result.college.image_url}
                        alt={result.college.name}
                        className="w-full sm:w-20 h-32 sm:h-20 rounded-xl object-cover flex-shrink-0 mb-2 sm:mb-0"
                      />
                      <div className="flex-1 flex flex-col sm:flex-row justify-between gap-4 w-full">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded font-medium">
                              {result.college.type}
                            </span>
                            <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                              <Star size={12} className="fill-amber-500" /> {result.college.rating}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{result.college.name}</h4>
                          <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                            <MapPin size={14} /> {result.college.location}, {result.college.state}
                          </p>
                        </div>
                        <div className="sm:text-right flex flex-col justify-center border-t sm:border-t-0 border-gray-100 pt-3 sm:pt-0 mt-1 sm:mt-0">
                          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Closing Rank</p>
                          <p className="text-xl font-black text-gray-900">{result.cutoff_rank}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white rounded-3xl border border-gray-100 shadow-sm text-center p-8">
              <div className="bg-red-50 text-red-500 p-4 rounded-full mb-4">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No colleges found</h3>
              <p className="text-gray-500 max-w-md mx-auto">Based on the historical data, a rank of {rank} might not meet the cutoff for the specified category and exam in our database. Try a different category or rank.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
