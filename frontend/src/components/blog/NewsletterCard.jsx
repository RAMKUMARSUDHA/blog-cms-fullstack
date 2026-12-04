import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export const NewsletterCard = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="my-16 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl relative z-10 space-y-4">
        <div className="inline-flex items-center space-x-2 bg-teal-500/20 text-teal-300 text-xs font-semibold px-3 py-1 rounded-full border border-teal-500/30">
          <Mail className="w-3.5 h-3.5" />
          <span>The Weekly Digest</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Stay ahead of distributed systems & modern web architecture
        </h3>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Join 28,000+ software engineers, engineering leads, and CTOs who receive our curated weekly architectural analyses and deep technical breakdowns.
        </p>

        {subscribed ? (
          <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 p-4 rounded-2xl max-w-md">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">
              Thank you for subscribing! Check your inbox for our architectural guide.
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 pt-2 max-w-md">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email..."
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm rounded-xl transition shadow-lg"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-xs text-slate-400">
          Zero spam. Unsubscribe with one click anytime.
        </p>
      </div>
    </section>
  );
};
