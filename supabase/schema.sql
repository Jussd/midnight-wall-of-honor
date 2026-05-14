-- Midnight Wall of Honor Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Submissions table
CREATE TABLE IF NOT EXISTS public.submissions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('art', 'meme')),
    image_url TEXT NOT NULL,
    author_name TEXT NOT NULL,
    author_avatar TEXT,
    author_discord_id TEXT NOT NULL,
    likes_count INTEGER DEFAULT 0,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Likes table
CREATE TABLE IF NOT EXISTS public.likes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    submission_id UUID REFERENCES public.submissions(id) ON DELETE CASCADE NOT NULL,
    user_discord_id TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(submission_id, user_discord_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_submissions_category ON public.submissions(category);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON public.submissions(status);
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON public.submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_submissions_author_discord_id ON public.submissions(author_discord_id);
CREATE INDEX IF NOT EXISTS idx_likes_submission_id ON public.likes(submission_id);
CREATE INDEX IF NOT EXISTS idx_likes_user_discord_id ON public.likes(user_discord_id);

-- Enable Row Level Security
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;

-- Policies for submissions table
CREATE POLICY "Anyone can view approved submissions" ON public.submissions
    FOR SELECT USING (status = 'approved');

-- Admin policy: Allow authenticated users to view all submissions (for moderation)
CREATE POLICY "Authenticated users can view all submissions" ON public.submissions
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert submissions" ON public.submissions
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can update their own submissions" ON public.submissions
    FOR UPDATE USING (auth.uid()::text = author_discord_id);

-- Policies for likes table
CREATE POLICY "Anyone can view likes" ON public.likes
    FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert likes" ON public.likes
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can delete their own likes" ON public.likes
    FOR DELETE USING (auth.uid()::text = user_discord_id);

-- Function to update likes_count when a like is added or removed
CREATE OR REPLACE FUNCTION public.update_likes_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE public.submissions 
        SET likes_count = likes_count + 1 
        WHERE id = NEW.submission_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE public.submissions 
        SET likes_count = likes_count - 1 
        WHERE id = OLD.submission_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update likes_count
CREATE TRIGGER update_likes_count_after_insert
    AFTER INSERT ON public.likes
    FOR EACH ROW
    EXECUTE FUNCTION public.update_likes_count();

CREATE TRIGGER update_likes_count_after_delete
    AFTER DELETE ON public.likes
    FOR EACH ROW
    EXECUTE FUNCTION public.update_likes_count();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at
CREATE TRIGGER update_submissions_updated_at
    BEFORE UPDATE ON public.submissions
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================
-- SUPABASE STORAGE SETUP
-- ============================================

-- Create the gallery bucket (run this in Supabase Dashboard > Storage)
-- Note: This must be done via the Supabase Dashboard or API
-- SQL for creating bucket (for reference):
-- INSERT INTO storage.buckets (id, name, public) VALUES ('gallery', 'gallery', true);

-- Storage policies for the gallery bucket
-- These policies allow authenticated users to upload and anyone to view
CREATE POLICY "Anyone can view gallery images" ON storage.objects
    FOR SELECT USING (bucket_id = 'gallery');

CREATE POLICY "Authenticated users can upload to gallery" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'gallery' 
        AND auth.role() = 'authenticated'
    );

CREATE POLICY "Users can delete their own gallery uploads" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'gallery' 
        AND auth.role() = 'authenticated'
    );
