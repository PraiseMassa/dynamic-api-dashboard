import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Quote, 
  RefreshCw, 
  Copy, 
  Check, 
  Bookmark, 
  Sparkles, 
  Heart 
} from 'lucide-react';

const FEATURED_VERSES = [
  'john 3:16',
  'philippians 4:13',
  'proverbs 3:5-6',
  'psalm 23:1',
  'romans 8:28',
  'isaiah 40:31',
  'jeremiah 29:11',
];

export default function App() {
  const [activeTab, setActiveTab] = useState('devotional');
  const [verseData, setVerseData] = useState(null);
  const [quoteData, setQuoteData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [savedFavorites, setSavedFavorites] = useState(() => {
    const local = localStorage.getItem('devotional_favorites');
    return local ? JSON.parse(local) : [];
  });

  // Fetch Bible Verse
  const fetchVerse = async (reference) => {
    setLoading(true);
    setError(null);
    try {
      const refToFetch = reference || FEATURED_VERSES[Math.floor(Math.random() * FEATURED_VERSES.length)];
      const res = await fetch(`https://bible-api.com/${encodeURIComponent(refToFetch)}`);
      if (!res.ok) throw new Error('Failed to fetch verse');
      const data = await res.json();
      setVerseData(data);
    } catch (err) {
      setError('Could not load verse. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch Daily Quote
  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://dummyjson.com/quotes/random');
      if (!res.ok) throw new Error('Failed to fetch quote');
      const data = await res.json();
      setQuoteData(data);
    } catch (err) {
      setError('Could not load quote. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'devotional') {
      fetchVerse('jeremiah 29:11');
    } else if (activeTab === 'quotes') {
      fetchQuote();
    }
  }, [activeTab]);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleSaveFavorite = (item) => {
    const exists = savedFavorites.some((fav) => fav.id === item.id);
    let updated;
    if (exists) {
      updated = savedFavorites.filter((fav) => fav.id !== item.id);
    } else {
      updated = [...savedFavorites, item];
    }
    setSavedFavorites(updated);
    localStorage.setItem('devotional_favorites', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/60 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Daily Bread & Inspiration
              </h1>
              <p className="text-xs text-slate-400">Devotionals & Quote Generator</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex bg-slate-800/80 p-1 rounded-xl border border-slate-700/50">
            <button
              onClick={() => setActiveTab('devotional')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'devotional'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Devotional
            </button>
            <button
              onClick={() => setActiveTab('quotes')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'quotes'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Quote className="w-4 h-4" />
              Quotes
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'favorites'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              Saved ({savedFavorites.length})
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10">
        {/* Error State */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {/* Tab 1: Bible Devotional */}
        {activeTab === 'devotional' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-slate-300">Popular Passages</h2>
              <button
                onClick={() => fetchVerse()}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm rounded-lg transition border border-slate-700 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Random Verse
              </button>
            </div>

            {/* Quick Select Buttons */}
            <div className="flex flex-wrap gap-2">
              {FEATURED_VERSES.map((ref) => (
                <button
                  key={ref}
                  onClick={() => fetchVerse(ref)}
                  className="px-3 py-1.5 bg-slate-800/50 hover:bg-indigo-600/20 hover:border-indigo-500/50 text-slate-300 text-xs rounded-lg border border-slate-700 transition capitalize"
                >
                  {ref}
                </button>
              ))}
            </div>

            {/* Content Card */}
            <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-8 relative shadow-xl backdrop-blur-sm">
              {loading ? (
                <div className="py-12 text-center text-slate-500">
                  <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-indigo-400" />
                  Fetching verse...
                </div>
              ) : verseData ? (
                <div className="space-y-6">
                  <span className="inline-block px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full text-xs font-semibold">
                    {verseData.translation_name}
                  </span>
                  <blockquote className="text-xl md:text-2xl leading-relaxed text-slate-100 font-serif italic">
                    "{verseData.text?.trim()}"
                  </blockquote>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                    <p className="text-base font-bold text-indigo-400">{verseData.reference}</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(`"${verseData.text?.trim()}" - ${verseData.reference}`)}
                        className="p-2 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition"
                        title="Copy to clipboard"
                      >
                        {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                      </button>
                      <button
                        onClick={() =>
                          toggleSaveFavorite({
                            id: verseData.reference,
                            type: 'Verse',
                            text: verseData.text?.trim(),
                            author: verseData.reference,
                          })
                        }
                        className="p-2 hover:bg-slate-700 rounded-lg transition"
                        title="Save to favorites"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            savedFavorites.some((f) => f.id === verseData.reference)
                              ? 'fill-red-500 text-red-500'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* Tab 2: Quotes Generator */}
        {activeTab === 'quotes' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-300">Motivational & Spiritual Quotes</h2>
              <button
                onClick={fetchQuote}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-lg transition shadow-lg shadow-indigo-600/20 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                New Quote
              </button>
            </div>

            <div className="bg-slate-800/40 border border-slate-800 rounded-2xl p-8 relative shadow-xl backdrop-blur-sm">
              {loading ? (
                <div className="py-12 text-center text-slate-500">
                  <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-indigo-400" />
                  Generating quote...
                </div>
              ) : quoteData ? (
                <div className="space-y-6">
                  <blockquote className="text-xl md:text-2xl leading-relaxed text-slate-100 font-serif italic">
                    "{quoteData.quote}"
                  </blockquote>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                    <p className="text-base font-semibold text-purple-400">— {quoteData.author}</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(`"${quoteData.quote}" — ${quoteData.author}`)}
                        className="p-2 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition"
                        title="Copy to clipboard"
                      >
                        {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                      </button>
                      <button
                        onClick={() =>
                          toggleSaveFavorite({
                            id: `quote-${quoteData.id}`,
                            type: 'Quote',
                            text: quoteData.quote,
                            author: quoteData.author,
                          })
                        }
                        className="p-2 hover:bg-slate-700 rounded-lg transition"
                        title="Save to favorites"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            savedFavorites.some((f) => f.id === `quote-${quoteData.id}`)
                              ? 'fill-red-500 text-red-500'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* Tab 3: Favorites List */}
        {activeTab === 'favorites' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-300">Saved Items</h2>
            {savedFavorites.length === 0 ? (
              <div className="text-center py-16 bg-slate-800/20 border border-slate-800 rounded-2xl text-slate-500">
                <Bookmark className="w-10 h-10 mx-auto mb-3 stroke-1 opacity-50" />
                <p>No saved verses or quotes yet.</p>
                <p className="text-xs text-slate-600 mt-1">Click the heart icon on any passage to bookmark it here.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {savedFavorites.map((item) => (
                  <div key={item.id} className="bg-slate-800/40 border border-slate-800 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2.5 py-0.5 bg-slate-700 text-slate-300 rounded-md font-medium">
                        {item.type}
                      </span>
                      <button
                        onClick={() => toggleSaveFavorite(item)}
                        className="text-xs text-red-400 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-slate-200 font-serif italic text-sm">"{item.text}"</p>
                    <p className="text-xs font-bold text-indigo-400 text-right">— {item.author}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 py-6 text-center text-xs text-slate-500">
        Built by Praise Massa • Portfolio Project #2
      </footer>
    </div>
  );
}