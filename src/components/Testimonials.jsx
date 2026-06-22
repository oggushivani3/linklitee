import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquarePlus } from 'lucide-react';

export default function Testimonials() {
  const [reviews, setReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', role: '', content: '', rating: 5 });

  useEffect(() => {
    // Load reviews from localStorage on mount
    const savedReviews = localStorage.getItem('linklitee_reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      // Default initial live review to get started
      const initial = [{
        id: Date.now(),
        name: "Alex Johnson",
        role: "Early Adopter",
        content: "Just tried this new URL shortener. It's incredibly fast and the UI is beautiful. Great job!",
        rating: 5,
        date: new Date().toLocaleDateString()
      }];
      setReviews(initial);
      localStorage.setItem('linklitee_reviews', JSON.stringify(initial));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.content) return;

    const reviewObj = {
      id: Date.now(),
      ...newReview,
      date: new Date().toLocaleDateString(),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newReview.name}`
    };

    const updatedReviews = [reviewObj, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('linklitee_reviews', JSON.stringify(updatedReviews));
    
    setNewReview({ name: '', role: '', content: '', rating: 5 });
    setShowForm(false);
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Live Community Reviews
          </motion.h2>
          <motion.p 
            className="text-lg text-slate-600 dark:text-slate-400 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Read what people are saying right now, or leave your own review below!
          </motion.p>
          
          <motion.button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <MessageSquarePlus className="w-5 h-5" />
            {showForm ? 'Cancel' : 'Write a Review'}
          </motion.button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden max-w-2xl mx-auto mb-16"
            >
              <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700">
                <h3 className="text-xl font-bold mb-6 text-center">Share your experience</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name *</label>
                    <input 
                      type="text" 
                      required
                      value={newReview.name}
                      onChange={e => setNewReview({...newReview, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:border-primary outline-none transition-colors dark:text-white"
                      placeholder="shivanioggu"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Role (Optional)</label>
                    <input 
                      type="text" 
                      value={newReview.role}
                      onChange={e => setNewReview({...newReview, role: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:border-primary outline-none transition-colors dark:text-white"
                      placeholder="Developer"
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: star})}
                        className="focus:outline-none"
                      >
                        <Star className={`w-8 h-8 ${star <= newReview.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Review *</label>
                  <textarea 
                    required
                    value={newReview.content}
                    onChange={e => setNewReview({...newReview, content: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:border-primary outline-none transition-colors dark:text-white min-h-[120px] resize-none"
                    placeholder="What do you think about LinkLitee?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors"
                >
                  Post Review
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {reviews.map((review, idx) => (
              <motion.div
                key={review.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx < 3 ? idx * 0.1 : 0 }}
                className="p-8 rounded-3xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-slate-300 dark:text-slate-600'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>
                
                <p className="text-slate-700 dark:text-slate-300 mb-8 italic flex-grow">
                  "{review.content}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <img 
                    src={review.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.name}`} 
                    alt={review.name} 
                    className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-700" 
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white line-clamp-1">{review.name}</h4>
                    {review.role && <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{review.role}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
