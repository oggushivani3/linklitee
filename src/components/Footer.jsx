import { Zap, Globe, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                LinkLitee
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
              The premium URL shortener for modern teams. Shorten, share, and track your links with ease.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-primary transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-primary transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-slate-900 dark:text-white">Product</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Features</a></li>

              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Integrations</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Changelog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-slate-900 dark:text-white">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500">
          <p>© {new Date().getFullYear()} LinkLitee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
