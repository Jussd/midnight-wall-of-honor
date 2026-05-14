"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Header from "../components/Header";
import ImagePreviewModal from "../components/ImagePreviewModal";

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

type SortOption = "most-liked" | "newest";

export default function ArtsPage() {
  const { data: session } = useSession();
  const [arts, setArts] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMockData, setIsMockData] = useState(false);
  const [likedStates, setLikedStates] = useState<Record<string, boolean>>({});
  const [sortBy, setSortBy] = useState<SortOption>("most-liked");
  const [previewModal, setPreviewModal] = useState<{
    isOpen: boolean;
    data: Submission | null;
  }>({ isOpen: false, data: null });

  useEffect(() => {
    const fetchArts = async () => {
      try {
        const response = await fetch('/api/submissions?category=art');
        const result = await response.json();
        
        if (result.data) {
          setArts(result.data);
          setIsMockData(result.isMock || false);
        }
      } catch (error) {
        console.error('Failed to fetch arts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArts();
  }, []);

  const handleLike = async (submissionId: string, currentLikes: number) => {
    if (!session) {
      alert("Please log in to like submissions");
      return;
    }

    const wasLiked = likedStates[submissionId];
    const newLikeState = !wasLiked;

    const newLikesCount = wasLiked 
      ? Math.max(0, currentLikes - 1) 
      : currentLikes + 1;

    setLikedStates(prev => ({ ...prev, [submissionId]: newLikeState }));
    setArts(prev => prev.map(art => 
      art.id === submissionId 
        ? { ...art, likes_count: newLikesCount }
        : art
    ));

    try {
      const method = wasLiked ? 'DELETE' : 'POST';
      const url = wasLiked
        ? `/api/submissions/${submissionId}/like?user_discord_id=${session.user?.email}`
        : `/api/submissions/${submissionId}/like`;

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'POST' ? JSON.stringify({ user_discord_id: session.user?.email }) : undefined,
      });

      const result = await response.json();

      if (!response.ok) {
        const errorMsg = result.error || `Failed to ${wasLiked ? 'unlike' : 'like'}: ${response.status}`;
        console.error('Like error:', errorMsg);
        setLikedStates(prev => ({ ...prev, [submissionId]: wasLiked }));
        setArts(prev => prev.map(art => 
          art.id === submissionId ? { ...art, likes_count: currentLikes } : art
        ));
        alert(errorMsg);
        return;
      }

      setArts(prev => prev.map(art => 
        art.id === submissionId ? { ...art, likes_count: result.likes_count } : art
      ));
    } catch (error) {
      console.error('Failed to like/unlike:', error);
      setLikedStates(prev => ({ ...prev, [submissionId]: wasLiked }));
      setArts(prev => prev.map(art => 
        art.id === submissionId ? { ...art, likes_count: currentLikes } : art
      ));
      alert("An error occurred while processing your like. Please try again.");
    }
  };

  const sortedArts = [...arts].sort((a, b) => {
    if (sortBy === "most-liked") return b.likes_count - a.likes_count;
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  const placeholderArts = [
    { id: "1", title: "Cosmic Dreams", artist: "@crypto_artist", likes: 2400, image_url: "" },
    { id: "2", title: "Digital Horizon", artist: "@pixel_master", likes: 1800, image_url: "" },
    { id: "3", title: "Neon Genesis", artist: "@block_creator", likes: 1500, image_url: "" },
    { id: "4", title: "Quantum Flux", artist: "@chain_artist", likes: 1200, image_url: "" },
    { id: "5", title: "Ethereal Void", artist: "@nft_visionary", likes: 980, image_url: "" },
    { id: "6", title: "Cyber Punk", artist: "@neon_king", likes: 875, image_url: "" },
    { id: "7", title: "Blockchain Art", artist: "@hash_master", likes: 756, image_url: "" },
    { id: "8", title: "Token Dreams", artist: "@mint_queen", likes: 654, image_url: "" },
    { id: "9", title: "Meta Verse", artist: "@virtual_art", likes: 543, image_url: "" },
    { id: "10", title: "Pixel Perfect", artist: "@retro_wave", likes: 432, image_url: "" },
    { id: "11", title: "Crypto Punk", artist: "@anon_art", likes: 321, image_url: "" },
    { id: "12", title: "Digital Gold", artist: "@btc_artist", likes: 210, image_url: "" },
  ];

  const sortedPlaceholderArts = [...placeholderArts].sort((a, b) => {
    if (sortBy === "most-liked") return b.likes - a.likes;
    return 0;
  });

  return (
    <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <Header />
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            <span className="gradient-text neon-text">Art Gallery</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto mb-6">
            Explore the finest digital art from our crypto community. 
            Each piece represents the creativity and innovation of blockchain culture.
          </p>
        </div>

        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="text-gray-400">
            <span className="text-xl font-bold text-white">{sortedArts.length > 0 ? sortedArts.length : placeholderArts.length}</span>
            <span className="ml-2">artworks</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Sort by:</span>
            <div className="flex rounded-lg overflow-hidden border border-gray-700">
              <button
                onClick={() => setSortBy("most-liked")}
                className={`px-4 py-2 text-sm transition-all duration-300 ${
                  sortBy === "most-liked" ? "bg-purple-500 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                Most Liked
              </button>
              <button
                onClick={() => setSortBy("newest")}
                className={`px-4 py-2 text-sm transition-all duration-300 ${
                  sortBy === "newest" ? "bg-purple-500 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                }`}
              >
                Newest
              </button>
            </div>
          </div>
        </div>

        {isMockData && (
          <div className="mb-6 p-4 rounded-xl bg-yellow-500/20 border border-yellow-500/50 text-yellow-400 text-center">
            <p className="text-sm">Showing placeholder data. Configure Supabase to enable full functionality.</p>
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : sortedArts.length === 0 && !isMockData ? (
          // Empty State
          <div className="cyber-card p-12 text-center max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-purple-500/20 flex items-center justify-center">
              <span className="text-4xl">🎨</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">No Arts Yet</h2>
            <p className="text-gray-400 mb-6">
              Be the first to share your digital art with the community! Submit your masterpiece and get recognized on the Wall of Honor.
            </p>
            <a href="/submit" className="discord-btn inline-flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
              Submit Your Art
            </a>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedArts.length > 0 ? (
                sortedArts.map((art, index) => (
                  <div 
                    key={art.id} 
                    className="cyber-card group cursor-pointer"
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => setPreviewModal({ isOpen: true, data: art })}
                  >
                    <div className="placeholder-art">
                      {art.image_url ? (
                        <img src={art.image_url} alt={art.title} className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <span className="placeholder-icon">🎨</span>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-purple-400 transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-gray-500 text-sm mb-3">by {art.author_name}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30">
                          Art
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLike(art.id, art.likes_count);
                          }}
                          className={`flex items-center gap-1 text-xs transition-all duration-300 ${
                            likedStates[art.id] ? 'text-pink-500' : 'text-gray-500 hover:text-pink-400'
                          }`}
                        >
                          <svg 
                            className={`w-4 h-4 transition-transform duration-300 ${
                              likedStates[art.id] ? 'scale-110 fill-current' : ''
                            }`}
                            fill={likedStates[art.id] ? "currentColor" : "none"}
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          {art.likes_count}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                sortedPlaceholderArts.map((art, index) => (
                  <div 
                    key={art.id} 
                    className="cyber-card group cursor-pointer"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="placeholder-art">
                      <span className="placeholder-icon">🎨</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-purple-400 transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-gray-500 text-sm mb-3">by {art.artist}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30">
                          Art
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                          </svg>
                          {art.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-center mt-12">
              <a href="/submit" className="discord-btn text-base px-8 py-3">
                Submit Your Art
              </a>
            </div>
          </>
        )}
      </div>

      {/* Image Preview Modal */}
      {previewModal.isOpen && previewModal.data && (
        <ImagePreviewModal
          isOpen={previewModal.isOpen}
          onClose={() => setPreviewModal({ isOpen: false, data: null })}
          imageSrc={previewModal.data.image_url || ''}
          title={previewModal.data.title}
          author={previewModal.data.author_name}
          likes={previewModal.data.likes_count}
          category={previewModal.data.category}
        />
      )}
    </main>
  );
}