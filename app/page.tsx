"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "./components/Header";

interface Submission {
  id: string;
  title: string;
  description: string;
  category: string;
  image_url: string;
  author_name: string;
  author_avatar: string | null;
  author_discord_id: string;
  likes_count: number;
  status: string;
  created_at: string;
}

export default function HomePage() {
  const [topArts, setTopArts] = useState<Submission[]>([]);
  const [topMemes, setTopMemes] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTopWorks = async () => {
      try {
        const [artsRes, memesRes] = await Promise.all([
          fetch('/api/submissions?category=art'),
          fetch('/api/submissions?category=meme')
        ]);
        
        const artsResult = await artsRes.json();
        const memesResult = await memesRes.json();
        
        // Filter approved, sort by likes, take top 5
        if (artsResult.data) {
          const approvedArts = artsResult.data.filter((s: Submission) => s.status === 'approved');
          const sortedArts = approvedArts.sort((a: Submission, b: Submission) => b.likes_count - a.likes_count).slice(0, 5);
          setTopArts(sortedArts);
        }
        if (memesResult.data) {
          const approvedMemes = memesResult.data.filter((s: Submission) => s.status === 'approved');
          const sortedMemes = approvedMemes.sort((a: Submission, b: Submission) => b.likes_count - a.likes_count).slice(0, 5);
          setTopMemes(sortedMemes);
        }
      } catch (error) {
        console.error('Failed to fetch top works:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTopWorks();
  }, []);

  return (
    <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <Header />
      
      {/* Hero Section */}
      <section className="min-h-[70vh] flex items-center justify-center mb-20">
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-5xl sm:text-7xl font-extrabold mb-6">
            <span className="gradient-text neon-text">Midnight Wall of Honor</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            The premier crypto community gallery for digital art and memes. 
            <span className="text-purple-400"> Submit</span>, 
            <span className="text-indigo-400"> vote</span>, and 
            <span className="text-pink-400"> celebrate</span> blockchain culture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/arts" className="cyber-card hover:bg-purple-500/20 hover:border-purple-500/50 text-lg px-6 py-4 flex items-center justify-center gap-2 transition-all duration-300">
              <span className="text-2xl">🎨</span>
              Explore Arts
            </Link>
            <Link href="/memes" className="cyber-card hover:bg-indigo-500/20 hover:border-indigo-500/50 text-lg px-6 py-4 flex items-center justify-center gap-2 transition-all duration-300">
              <span className="text-2xl">😂</span>
              Explore Memes
            </Link>
            <Link href="/submit" className="discord-btn text-lg px-6 py-4 flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
              Submit Creation
            </Link>
          </div>
        </div>
      </section>

      {/* Top Arts Section */}
      <section className="mb-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">
              <span className="gradient-text">Top Arts</span>
            </h2>
            <p className="text-gray-400">The most liked digital art from our community</p>
          </div>
          <Link href="/arts" className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2">
            View All
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : topArts.length === 0 ? (
          <div className="cyber-card p-8 text-center">
            <span className="text-4xl mb-3 block">🎨</span>
            <p className="text-gray-400 mb-4">No approved arts yet. Be the first to submit!</p>
            <Link href="/submit" className="text-purple-400 hover:text-purple-300 transition-colors text-sm">
              Submit your art →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {topArts.map((art, index) => (
              <Link href="/arts" key={art.id} className="cyber-card group cursor-pointer">
                <div className="placeholder-art">
                  {art.image_url ? (
                    <img src={art.image_url} alt={art.title} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <span className="placeholder-icon">🎨</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-purple-400 transition-colors truncate">
                    {art.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-3 truncate">
                    by {art.author_name}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">
                      #{index + 1}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      {art.likes_count}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Top Memes Section */}
      <section className="mb-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">
              <span className="gradient-text">Top Memes</span>
            </h2>
            <p className="text-gray-400">The dankest memes that broke the internet</p>
          </div>
          <Link href="/memes" className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-2">
            View All
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : topMemes.length === 0 ? (
          <div className="cyber-card p-8 text-center">
            <span className="text-4xl mb-3 block">😂</span>
            <p className="text-gray-400 mb-4">No approved memes yet. Share your first meme!</p>
            <Link href="/submit" className="text-indigo-400 hover:text-indigo-300 transition-colors text-sm">
              Submit your meme →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {topMemes.map((meme, index) => (
              <Link href="/memes" key={meme.id} className="cyber-card group cursor-pointer">
                <div className="placeholder-art">
                  {meme.image_url ? (
                    <img src={meme.image_url} alt={meme.title} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <span className="placeholder-icon">😂</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-indigo-400 transition-colors truncate">
                    {meme.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-3 truncate">
                    by {meme.author_name}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">
                      #{index + 1}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                      {meme.likes_count}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="cyber-card p-12 text-center mb-20">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          <span className="gradient-text">Ready to Join?</span>
        </h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Share your creations with the community and get recognized on the Midnight Wall of Honor.
        </p>
        <Link href="/submit" className="discord-btn text-lg px-8 py-4 inline-flex items-center gap-2">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          Start Creating
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-800">
        <p className="text-gray-500 text-sm">
          © 2026 Midnight Wall of Honor. Built with Next.js, Supabase & Tailwind CSS.
        </p>
      </footer>
    </main>
  );
}