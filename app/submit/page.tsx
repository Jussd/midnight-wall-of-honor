"use client";

import { useState, useRef } from "react";
import { useSession, signIn } from "next-auth/react";
import Header from "../components/Header";
import { isSupabaseConfigured } from "@/lib/supabase";

export default function SubmitPage() {
  const { data: session, status } = useSession();
  const [category, setCategory] = useState("art");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Show loading state
  if (status === "loading") {
    return (
      <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </main>
    );
  }

  // Show login required message if not authenticated
  if (!session) {
    return (
      <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
        <Header />
        <div className="max-w-md mx-auto mt-20">
          <div className="cyber-card p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-purple-500/20 flex items-center justify-center">
              <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-4">
              <span className="gradient-text">Login Required</span>
            </h1>
            <p className="text-gray-400 mb-8">
              You need to be logged in to submit your creations to the Midnight Wall of Honor.
              Sign in with Discord to continue.
            </p>
            <button
              onClick={() => signIn("discord")}
              className="discord-btn text-base px-8 py-3 mx-auto"
            >
              <svg 
                className="w-5 h-5" 
                viewBox="0 0 24 24" 
                fill="currentColor"
              >
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
              </svg>
              Sign in with Discord
            </button>
          </div>
        </div>
      </main>
    );
  }

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setSubmitMessage({
        type: 'error',
        text: 'Invalid file type. Only JPG, PNG, and WebP are allowed.'
      });
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setSubmitMessage({
        type: 'error',
        text: 'File size must be less than 10MB.'
      });
      return;
    }

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    setUploadedImageUrl(null);

    // Upload to Supabase Storage if configured
    if (isSupabaseConfigured) {
      setIsUploading(true);
      setSubmitMessage(null);

      try {
        const formData = new FormData();
        formData.append("file", file);

        // Use absolute path for API call
        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Upload failed");
        }

        setUploadedImageUrl(result.url);
        setSubmitMessage({
          type: 'success',
          text: 'Image uploaded successfully!'
        });
      } catch (error) {
        setSubmitMessage({
          type: 'error',
          text: error instanceof Error ? error.message : 'Failed to upload image.'
        });
      } finally {
        setIsUploading(false);
      }
    } else {
      setSubmitMessage({
        type: 'error',
        text: 'Supabase is not configured. Images cannot be uploaded.'
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isSupabaseConfigured) {
      setSubmitMessage({
        type: 'error',
        text: 'Supabase is not configured. Submissions cannot be saved.'
      });
      return;
    }

    if (!uploadedImageUrl && !previewUrl) {
      setSubmitMessage({
        type: 'error',
        text: 'Please upload an image.'
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage(null);

    const formData = new FormData(e.target as HTMLFormElement);
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;

    try {
      // Use absolute path for API call
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          description,
          category,
          image_url: uploadedImageUrl || previewUrl || '/placeholder.png',
          author_name: session.user?.name || 'Anonymous',
          author_avatar: session.user?.image || null,
          author_discord_id: session.user?.email || 'unknown',
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit');
      }

      setSubmitMessage({
        type: 'success',
        text: 'Submission received! It will be reviewed and approved by moderators.'
      });

      // Reset form
      (e.target as HTMLFormElement).reset();
      setPreviewUrl(null);
      setUploadedImageUrl(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Failed to submit. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <main className="relative z-10 min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <Header />
      <div className="max-w-3xl mx-auto">
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            <span className="gradient-text neon-text">Submit Creation</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Share your art or meme with the community. 
            Get recognized on the Midnight Wall of Honor.
          </p>
        </div>

        {/* Submit Message */}
        {submitMessage && (
          <div className={`mb-6 p-4 rounded-xl ${
            submitMessage.type === 'success' 
              ? 'bg-green-500/20 border border-green-500/50 text-green-400' 
              : 'bg-red-500/20 border border-red-500/50 text-red-400'
          }`}>
            {submitMessage.text}
          </div>
        )}

        {/* Supabase Warning */}
        {!isSupabaseConfigured && (
          <div className="mb-6 p-4 rounded-xl bg-yellow-500/20 border border-yellow-500/50 text-yellow-400">
            <p className="font-semibold mb-1">Supabase Not Configured</p>
            <p className="text-sm">
              Submissions cannot be saved until Supabase environment variables are set up.
            </p>
          </div>
        )}

        {/* Submit Form */}
        <form onSubmit={handleSubmit} className="cyber-card p-6 sm:p-8">
          <div className="space-y-6">
            {/* Category Select */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3">
                Category
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setCategory("art")}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                    category === "art"
                      ? "border-purple-500 bg-purple-500/20 text-white"
                      : "border-gray-700 bg-gray-800/50 text-gray-400 hover:border-purple-500/50"
                  }`}
                >
                  <span className="text-3xl">🎨</span>
                  <span className="font-semibold">Art</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCategory("meme")}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                    category === "meme"
                      ? "border-indigo-500 bg-indigo-500/20 text-white"
                      : "border-gray-700 bg-gray-800/50 text-gray-400 hover:border-indigo-500/50"
                  }`}
                >
                  <span className="text-3xl">😂</span>
                  <span className="font-semibold">Meme</span>
                </button>
              </div>
            </div>

            {/* Title Input */}
            <div>
              <label 
                htmlFor="title" 
                className="block text-sm font-semibold text-gray-300 mb-2"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                placeholder="Enter your creation title..."
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
              />
            </div>

            {/* Description Textarea */}
            <div>
              <label 
                htmlFor="description" 
                className="block text-sm font-semibold text-gray-300 mb-2"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={4}
                placeholder="Tell us about your creation..."
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Image Upload
              </label>
              <input
                ref={fileInputRef}
                type="file"
                id="image"
                name="image"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
              <div 
                onClick={triggerFileInput}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer ${
                  previewUrl 
                    ? "border-purple-500 bg-purple-500/10" 
                    : "border-gray-700 hover:border-purple-500/50 bg-gray-900/30"
                }`}
              >
                {isUploading ? (
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-400">Uploading image...</p>
                  </div>
                ) : previewUrl ? (
                  <div className="relative">
                    <img 
                      src={previewUrl} 
                      alt="Preview" 
                      className="max-h-64 mx-auto rounded-lg shadow-lg"
                    />
                    <p className="mt-3 text-sm text-purple-400">
                      {uploadedImageUrl ? '✓ Image uploaded!' : 'Click to change image'}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-gray-400 mb-2">
                      Drag and drop your image here, or click to browse
                    </p>
                    <p className="text-sm text-gray-600">
                      Supports: JPG, PNG, WebP (Max 10MB)
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !isSupabaseConfigured || !previewUrl}
              className={`w-full discord-btn text-lg py-4 justify-center ${
                isSubmitting || !isSupabaseConfigured || !previewUrl
                  ? 'opacity-50 cursor-not-allowed' 
                  : ''
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                  Submit to the Wall of Honor
                </>
              )}
            </button>

            {/* Terms Notice */}
            <p className="text-xs text-gray-500 text-center">
              By submitting, you confirm this is your original work and agree to our community guidelines.
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}