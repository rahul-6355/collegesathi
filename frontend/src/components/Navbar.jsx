import { Link, useLocation } from 'react-router-dom';
import { useCompareStore } from '../store/compareStore';
import { GraduationCap, Scale, LayoutDashboard, LineChart } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const selectedColleges = useCompareStore((state) => state.selectedColleges);

  const navLinks = [
    { name: 'Home', href: '/', icon: LayoutDashboard },
    { name: 'Colleges', href: '/colleges', icon: GraduationCap },
    { name: 'Predictor', href: '/predictor', icon: LineChart },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <GraduationCap size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">CollegeSathi</span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'
                  }`}
                >
                  <Icon size={16} />
                  {link.name}
                </Link>
              );
            })}
          </div>

          <Link to="/compare" className="relative flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
            <Scale size={18} />
            <span className="hidden sm:inline">Compare</span>
            {selectedColleges.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                {selectedColleges.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
