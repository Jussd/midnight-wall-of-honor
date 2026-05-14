"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Header from "../components/Header";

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

export default function AdminPage() {
  const { data: session, status } = useSession();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showDebug, setShowDebug] = useState(false);

  useEffect(() => {
    if (status === "loading") return;
    
    if (!session) {
      redirect("/");
      return;
    }

    // Check if user is admin using Discord user ID
    const adminIds = process.env.NEXT_PUBLIC_ADMIN_DISCORD_IDS?.split(",") || [];
    const currentUserId = session.user?.id;
    
    // For debugging: show current user ID
    console.log("Current user ID:", currentUserId);
    console.log("Admin IDs:", adminIds);
    
    // If no admin IDs set, allow access for demo purposes
    if (adminIds.length === 0) {
      setIsAdmin(true);
    } else if (currentUserId && adminIds.includes(currentUserId)) {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [session, status]);

  useEffect(() => {
    if (isAdmin) {
      fetchSubmissions();
    }
  }, [isAdmin]);

  const fetchSubmissions = async () => {
    try {
      // Fetch all submissions regardless of status for admin dashboard
      const response = await fetch('/api/submissions?all_statuses=true');
      const result = await response.json();
      console.log('Admin fetch result:', result);
      if (result.data) {
        setSubmissions(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch submissions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleModerate = async (id: string, action: 'approve' | 'reject') => {
    try {
      const response = await fetch(`/api/submissions/${id}/moderate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Failed to moderate');
      }

      // Update local state - change status of the submission
      setSubmissions(prev => prev.map(s => 
        s.id === id ? { ...s, status: action === 'approve' ? 'approved' : 'rejected' } : s
      ));
    } catch (error) {
      console.error('Failed to moderate:', error);
      alert('Failed to moderate submission');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this submission? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/submissions/${id}/delete`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Failed to delete');
      }

      // Update local state - remove the submission
      setSubmissions(prev => prev.filter(s => s.id !== id));
    } catch (error) {
      console.error('Failed to delete:', error);
      alert('Failed to delete submission');
    }
  };

  if (status === "loading") {
    return (
      <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </main>
    );
  }

  if (!session) {
    return null; // Will redirect
  }

  if (!isAdmin) {
    return (
      <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="cyber-card p-8 max-w-md text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
            <span className="text-4xl">🚫</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-400 mb-6">
            You do not have admin privileges to access this page.
          </p>
          
          <div className="mb-6 p-4 bg-gray-900 rounded-lg text-left">
            <p className="text-sm text-gray-500 mb-2">Your Discord User ID:</p>
            <p className="text-white font-mono text-sm break-all">
              {session.user?.id || 'Not available'}
            </p>
          </div>

          <button
            onClick={() => setShowDebug(!showDebug)}
            className="text-xs text-gray-500 hover:text-gray-400 mb-4"
          >
            {showDebug ? 'Hide' : 'Show'} Debug Info
          </button>

          {showDebug && (
            <div className="mb-6 p-4 bg-gray-900 rounded-lg text-left text-xs">
              <p className="text-gray-500 mb-2">Debug Information:</p>
              <p className="text-gray-400">
                <span className="text-gray-500">Session User ID:</span> {session.user?.id}
              </p>
              <p className="text-gray-400">
                <span className="text-gray-500">Admin IDs:</span> {process.env.NEXT_PUBLIC_ADMIN_DISCORD_IDS}
              </p>
              <p className="text-gray-400">
                <span className="text-gray-500">Match:</span> {process.env.NEXT_PUBLIC_ADMIN_DISCORD_IDS?.split(',').includes(session.user?.id || '') ? 'Yes' : 'No'}
              </p>
            </div>
          )}

          <a href="/" className="discord-btn inline-flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Go Home
          </a>
        </div>
      </main>
    );
  }

  const pendingSubmissions = submissions.filter(s => s.status === 'pending');
  const approvedSubmissions = submissions.filter(s => s.status === 'approved');
  const rejectedSubmissions = submissions.filter(s => s.status === 'rejected');

  // Debug info
  const debugInfo = `Total fetched: ${submissions.length} | Pending: ${pendingSubmissions.length} | Approved: ${approvedSubmissions.length} | Rejected: ${rejectedSubmissions.length}`;

  return (
    <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <Header />
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="gradient-text">Admin Dashboard</span>
          </h1>
          <p className="text-gray-400">Moderate submissions and manage the gallery</p>
          {/* Debug text - visible temporarily */}
          <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <p className="text-yellow-400 text-sm font-mono">
              🔍 DEBUG: {debugInfo}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="cyber-card p-4">
            <p className="text-2xl font-bold text-white">{submissions.length}</p>
            <p className="text-sm text-gray-500">Total</p>
          </div>
          <div className="cyber-card p-4">
            <p className="text-2xl font-bold text-yellow-400">{pendingSubmissions.length}</p>
            <p className="text-sm text-gray-500">Pending</p>
          </div>
          <div className="cyber-card p-4">
            <p className="text-2xl font-bold text-green-400">{approvedSubmissions.length}</p>
            <p className="text-sm text-gray-500">Approved</p>
          </div>
          <div className="cyber-card p-4">
            <p className="text-2xl font-bold text-red-400">{rejectedSubmissions.length}</p>
            <p className="text-sm text-gray-500">Rejected</p>
          </div>
        </div>

        {/* Pending Submissions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-yellow-400">⏳</span>
            Pending Review
            <span className="text-sm font-normal text-gray-500">({pendingSubmissions.length})</span>
          </h2>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : pendingSubmissions.length === 0 ? (
            <div className="cyber-card p-8 text-center">
              <span className="text-4xl mb-3 block">✅</span>
              <p className="text-gray-400">All caught up! No pending submissions.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pendingSubmissions.map((submission) => (
                <div key={submission.id} className="cyber-card">
                  <div className="placeholder-art mb-4">
                    {submission.image_url ? (
                      <img src={submission.image_url} alt={submission.title} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <span className="placeholder-icon">🖼️</span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-white">{submission.title}</h3>
                        <p className="text-sm text-gray-500">by {submission.author_name}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        submission.category === 'art' 
                          ? 'bg-purple-500/20 text-purple-400' 
                          : 'bg-indigo-500/20 text-indigo-400'
                      }`}>
                        {submission.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">{submission.description}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleModerate(submission.id, 'approve')}
                        className="flex-1 py-2 px-3 bg-green-500/20 border border-green-500/50 text-green-400 hover:bg-green-500/30 rounded-lg transition-all text-sm font-medium"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleModerate(submission.id, 'reject')}
                        className="flex-1 py-2 px-3 bg-red-500/20 border border-red-500/50 text-red-400 hover:bg-red-500/30 rounded-lg transition-all text-sm font-medium"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Approved */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-green-400">✅</span>
            Recently Approved
            <span className="text-sm font-normal text-gray-500">({approvedSubmissions.length})</span>
          </h2>

          {approvedSubmissions.length === 0 ? (
            <div className="cyber-card p-8 text-center">
              <p className="text-gray-400">No approved submissions yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {approvedSubmissions.slice(0, 6).map((submission) => (
                <div key={submission.id} className="cyber-card">
                  <div className="placeholder-art mb-4">
                    {submission.image_url ? (
                      <img src={submission.image_url} alt={submission.title} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <span className="placeholder-icon">🖼️</span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-white">{submission.title}</h3>
                        <p className="text-sm text-gray-500">by {submission.author_name}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        submission.category === 'art' 
                          ? 'bg-purple-500/20 text-purple-400' 
                          : 'bg-indigo-500/20 text-indigo-400'
                      }`}>
                        {submission.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        {submission.likes_count}
                      </span>
                      <span>•</span>
                      <span>{new Date(submission.created_at).toLocaleDateString()}</span>
                    </div>
                    <button
                      onClick={() => handleDelete(submission.id)}
                      className="w-full py-2 px-3 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-lg transition-all text-sm font-medium flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Rejected Submissions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span className="text-red-400">❌</span>
            Rejected
            <span className="text-sm font-normal text-gray-500">({rejectedSubmissions.length})</span>
          </h2>

          {rejectedSubmissions.length === 0 ? (
            <div className="cyber-card p-8 text-center">
              <p className="text-gray-400">No rejected submissions.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rejectedSubmissions.map((submission) => (
                <div key={submission.id} className="cyber-card border-red-500/20">
                  <div className="placeholder-art mb-4">
                    {submission.image_url ? (
                      <img src={submission.image_url} alt={submission.title} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <span className="placeholder-icon">🖼️</span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-white">{submission.title}</h3>
                        <p className="text-sm text-gray-500">by {submission.author_name}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        submission.category === 'art' 
                          ? 'bg-purple-500/20 text-purple-400' 
                          : 'bg-indigo-500/20 text-indigo-400'
                      }`}>
                        {submission.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">
                      Rejected on {new Date(submission.created_at).toLocaleDateString()}
                    </p>
                    <button
                      onClick={() => handleDelete(submission.id)}
                      className="w-full py-2 px-3 bg-red-500/20 border border-red-500/50 text-red-400 hover:bg-red-500/30 rounded-lg transition-all text-sm font-medium flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
