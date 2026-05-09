import SearchBar from '../components/SearchBar';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Users, BookOpen, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

const bgImages = [
  "https://images.openai.com/static-rsc-4/fSVqwfYWa_XRm6O0E4RUF2c84s6S9Lxa1b76yp3M50WrwnY0GZQVVYYnYZiDD5GMjsNr3ODXwFr_Lh0E0Rp42qCJFd-1HU9yhq0Lf1MErDo7xqMDTWwr8YzC8L1clMUmoRfvCE2HT84klh4aYXDTBVTAsiyLMJcLtEKFwjInPHkuk_epopg5DXylW2L__Ly4?purpose=fullsize",
  "https://images.openai.com/static-rsc-4/_hsVij3aDM8vDMC9nnNcXedNd3utW4Xi48RIUbggpgRFw9kSF7VHv8M3_fkx0hJOURGogyOi6hGIwbI5ahOcQxGbKr09rFcRtfviNO6nzHRiyAqmomhIIE6FE3ysRktWVizW22cCvc-yfnlFikXm3HVAQO6VqWOsxHLMcrYxPvA?purpose=inline",
  "https://images.openai.com/static-rsc-4/CgLZFzeOLJbje4Eu7zlQh3cqpKUsz-_Nwa-laLdAu_2AfR6e5tQn8vxLrMdNeWGC5jD8OH7nlPiK4aXwdZ2nKYRjcwIh_aLK9DLooI0gvBw_htWSjqeix_ASCT3-Hnuh6qZpseg67wZ12lLTc-2vqlI6bynLzMypUr49mDGBiVo?purpose=inline",
  "https://images.openai.com/static-rsc-4/B6Mk_yfUhe6Pp_08Us9_1v1vR48xBr8l9YkS89CdAdTh_NKG3YAJhp4DPAVd5AlyblbXDzulLgQkR2rq7Vf2uXqhQaLv44bAZLnt8vyzXPqpjM_i2hD_UAYhF4Fh3-mJzNfcDDJtbm02snDtENib40FqRYSmMYz9eINfFGumCE0?purpose=inline",
  "https://images.openai.com/static-rsc-4/e4Wp9DJOaZcbHmaiuITNxJ4HIYwtLhvKwBo413zk_aSKAtl99KbSNyVqmYSxVEP7Sf1Zx5-NsrJ81YzL2J8LOcRKoaynJHjkLWyrMVMeL1C4iwIkE3j0ukiMInMi3mUyT_kJz7D9Sy5uo_L7mF4iVzwm_FXVWUV7h8_KsqWxTuBtE_kHmhm2gJeaZ9lTVDAp?purpose=fullsize",
];

export default function Home() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col">
      <section className="relative px-4 pt-20 pb-28 sm:pt-32 sm:pb-40 overflow-hidden">
        {bgImages.map((img, index) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out -z-20 ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img src={img} alt="College Campus" className="w-full h-full object-cover" />
          </div>
        ))}
        
        <div className="absolute inset-0 bg-white/50 -z-10" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-amber-100/40 to-transparent -z-10" />
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50/80 px-4 py-1.5 text-sm font-medium text-amber-800 mb-8 backdrop-blur-sm shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-amber-600 animate-pulse"></span>
            India's #1 College Discovery Platform
          </div>
          
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-7xl mb-8">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-500">Dream College</span> Today.
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-gray-700 font-medium mb-12" style={{textWrap: 'balance'}}>
            Explore top-ranked engineering, medical, and management institutes. Compare fees, check placement stats, and predict your JEE rank cutoffs instantly.
          </p>

          <SearchBar />

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-gray-600">
            <span className="flex items-center gap-2"><CheckBadge /> 500+ Top Colleges</span>
            <span className="flex items-center gap-2"><CheckBadge /> Real Placement Data</span>
            <span className="flex items-center gap-2"><CheckBadge /> Accurate Rank Predictor</span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <FeatureCard 
              icon={<BookOpen size={24} className="text-amber-600" />}
              title="Browse Colleges"
              desc="Filter colleges by fees, courses, and location to find your perfect match."
              link="/colleges"
              color="bg-amber-50"
            />
            <FeatureCard 
              icon={<Users size={24} className="text-yellow-600" />}
              title="Compare Institutes"
              desc="Side-by-side comparison of fees, placements, and ratings."
              link="/compare"
              color="bg-yellow-50"
            />
            <FeatureCard 
              icon={<Trophy size={24} className="text-orange-600" />}
              title="JEE Rank Predictor"
              desc="Enter your rank and category to see which colleges you can get into."
              link="/predictor"
              color="bg-orange-50"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function CheckBadge() {
  return (
    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
      <Star size={12} className="fill-emerald-600" />
    </div>
  );
}

function FeatureCard({ icon, title, desc, link, color }) {
  return (
    <Link to={link} className="group relative rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
      <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}>
        {icon}
      </div>
      <h3 className="mb-3 text-xl font-bold text-gray-900">{title}</h3>
      <p className="mb-6 text-gray-600 leading-relaxed">{desc}</p>
      <div className="flex items-center font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
        Get Started <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
