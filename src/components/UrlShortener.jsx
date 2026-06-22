import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link as LinkIcon, Copy, CheckCircle2, QrCode, ExternalLink, Share2, Loader2, Link2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import api from '../utils/api';

export default function UrlShortener() {
  const [url, setUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) return;

    try {
      new URL(url);
    } catch {
      setError('Please enter a valid URL (e.g., https://example.com)');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      const payload = { originalUrl: url };
      if (customAlias && userInfo) {
        payload.customAlias = customAlias;
      }

      const response = await api.post('/url/shorten', payload);
      if (response.data && typeof response.data === 'object' && response.data.shortUrl) {
        setResult(response.data);
        setUrl('');
        setCustomAlias('');
      } else {
        throw new Error('Invalid response from server. Please check if the backend API is configured correctly.');
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to shorten URL');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (result?.shortUrl) {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareLink = async () => {
    if (navigator.share && result?.shortUrl) {
      try {
        await navigator.share({
          title: 'LinkLitee Short URL',
          url: result.shortUrl
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  return (
    <section id="shortener" className="py-20 relative">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100 dark:border-slate-800">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Create Your Link</h2>
            <p className="text-slate-500 dark:text-slate-400">Paste your long URL below to generate a short, shareable link.</p>
          </div>

          <form onSubmit={handleSubmit} className="relative mb-6 flex flex-col gap-4">
            <div className="relative flex items-center">
              <div className="absolute left-6 text-slate-400">
                <LinkIcon className="w-6 h-6" />
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setError('');
                }}
                placeholder="https://your-long-url.com/very/long/path"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-primary rounded-xl md:rounded-full py-5 pl-16 pr-4 md:pr-40 text-lg outline-none transition-all dark:text-white placeholder:text-slate-400"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !url}
                className="hidden md:flex absolute right-2 px-8 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed items-center gap-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Shorten'}
              </button>
            </div>

            {userInfo && (
              <div className="relative flex items-center mt-2">
                <div className="absolute left-6 text-slate-400">
                  <Link2 className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={customAlias}
                  onChange={(e) => setCustomAlias(e.target.value)}
                  placeholder="Custom alias (optional)"
                  className="w-full md:w-1/2 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-primary rounded-xl md:rounded-full py-4 pl-14 pr-4 outline-none transition-all dark:text-white placeholder:text-slate-400"
                  disabled={isLoading}
                />
              </div>
            )}
            
            <button
              type="submit"
              disabled={isLoading || !url}
              className="md:hidden w-full mt-2 py-4 rounded-xl bg-primary text-white font-semibold flex justify-center items-center gap-2"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Shorten'}
            </button>

            {error && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 mt-2 ml-4 text-sm"
              >
                {error}
              </motion.p>
            )}
          </form>

          <AnimatePresence>
            {result && result.shortUrl && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-8 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex-1 w-full truncate">
                      <p className="text-sm text-slate-500 mb-1 truncate">{result.originalUrl}</p>
                      <a 
                        href={result.shortUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors"
                      >
                        {result.shortUrl.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                    
                    <div className="flex items-center justify-center gap-3 w-full md:w-auto mt-4 md:mt-0 flex-wrap">
                      <button
                        onClick={() => setShowQR(!showQR)}
                        className={`p-3 rounded-xl transition-colors ${showQR ? 'bg-primary text-white' : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600'}`}
                        title="QR Code"
                      >
                        <QrCode className="w-5 h-5" />
                      </button>
                      <button
                        onClick={shareLink}
                        className="p-3 rounded-xl bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
                        title="Share"
                      >
                        <Share2 className="w-5 h-5" />
                      </button>
                      <a
                        href={result.shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-xl bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
                        title="Open Link"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                      <button
                        onClick={copyToClipboard}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-secondary text-white font-medium hover:bg-secondary/90 transition-all active:scale-95"
                      >
                        {copied ? (
                          <>
                            <CheckCircle2 className="w-5 h-5" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-5 h-5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {showQR && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="mt-6 flex justify-center"
                      >
                        <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                          <QRCodeSVG 
                            value={result.shortUrl} 
                            size={160}
                            level="H"
                            includeMargin={true}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
