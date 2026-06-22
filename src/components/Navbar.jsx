import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Link as LinkIcon } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary rounded-xl text-white transform group-hover:rotate-12 transition-transform">
              <LinkIcon className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              LinkLitee Pro
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="/#hero" className="hover:text-primary transition-colors">Home</a>
            <a href="/#shorten" className="hover:text-primary transition-colors">Shorten</a>
            <a href="/#features" className="hover:text-primary transition-colors">Features</a>
            <a href="/#stats" className="hover:text-primary transition-colors">Stats</a>
            <a href="/#howitworks" className="hover:text-primary transition-colors">How It Works</a>
            <a href="/#testimonials" className="hover:text-primary transition-colors">Testimonials</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            <button 
              className="md:hidden p-2 text-slate-600 dark:text-slate-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-xl py-4 px-4 flex flex-col gap-4 font-medium"
          >
            <a href="/#hero" onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">Home</a>
            <a href="/#shorten" onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">Shorten</a>
            <a href="/#features" onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">Features</a>
            <a href="/#stats" onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">Stats</a>
            <a href="/#howitworks" onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">How It Works</a>
            <a href="/#testimonials" onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">Testimonials</a>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
