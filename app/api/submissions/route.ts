import { NextRequest, NextResponse } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

// Mock data for when Supabase is not configured
const mockSubmissions = [
  {
    id: "1",
    title: "Cosmic Dreams",
    description: "A journey through the cosmos",
    category: "art",
    image_url: "",
    author_name: "@crypto_artist",
    author_avatar: null,
    author_discord_id: "user1",
    likes_count: 42,
    status: "approved",
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Digital Horizon",
    description: "The future is digital",
    category: "art",
    image_url: "",
    author_name: "@pixel_master",
    author_avatar: null,
    author_discord_id: "user2",
    likes_count: 38,
    status: "approved",
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "HODL Forever",
    description: "Never selling my crypto",
    category: "meme",
    image_url: "",
    author_name: "@meme_lord",
    author_avatar: null,
    author_discord_id: "user3",
    likes_count: 156,
    status: "approved",
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    title: "To The Moon",
    description: "Rocket emoji intensifies",
    category: "meme",
    image_url: "",
    author_name: "@crypto_frog",
    author_avatar: null,
    author_discord_id: "user4",
    likes_count: 124,
    status: "approved",
    created_at: new Date().toISOString(),
  },
];

// GET /api/submissions - Fetch submissions
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const status = searchParams.get("status");
  const includeAllStatuses = searchParams.get("all_statuses") === "true";

  if (!isSupabaseConfigured || !supabase) {
    // Return mock data if Supabase is not configured
    let filteredData = mockSubmissions;
    if (category) {
      filteredData = mockSubmissions.filter(s => s.category === category);
    }
    return NextResponse.json({ data: filteredData, isMock: true });
  }

  // Fetch from Supabase
  let query = supabase
    .from("submissions")
    .select("*");

  // Apply status filter only if explicitly provided
  // For admin dashboard (all_statuses=true), fetch all statuses
  // For public endpoints without status, default to approved only
  if (status) {
    query = query.eq("status", status);
  } else if (!includeAllStatuses) {
    query = query.eq("status", "approved");
  }

  // Apply category filter if provided
  if (category) {
    query = query.eq("category", category);
  }

  // Order by created_at descending
  query = query.order("created_at", { ascending: false });

  const { data, error } = await query;

  if (error) {
    console.error("Supabase query error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  console.log(`Fetched ${data?.length || 0} submissions with status=${status || (includeAllStatuses ? "all" : "approved")}, category=${category || "all"}`);

  return NextResponse.json({ data, isMock: false, totalFetched: data?.length || 0 });
}

// POST /api/submissions - Create a new submission
export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured || !supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 }
    );
  }

  const body = await request.json();
  const {
    title,
    description,
    category,
    image_url,
    author_name,
    author_avatar,
    author_discord_id,
  } = body;

  // Validate required fields
  if (!title || !description || !category || !image_url || !author_discord_id) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("submissions")
    .insert([
      {
        title,
        description,
        category,
        image_url,
        author_name,
        author_avatar,
        author_discord_id,
        status: "pending", // New submissions start as pending
      },
    ])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data, message: "Submission created successfully" });
}