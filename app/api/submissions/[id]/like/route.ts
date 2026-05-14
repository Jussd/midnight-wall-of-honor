import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// POST /api/submissions/[id]/like - Like a submission
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 }
    );
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);
  const { id } = await params;
  const body = await request.json();
  const { user_discord_id } = body;

  if (!user_discord_id) {
    return NextResponse.json(
      { error: "User Discord ID is required" },
      { status: 400 }
    );
  }

  try {
    // Check if submission exists
    const { data: submission, error: submissionError } = await supabase
      .from("submissions")
      .select("id, likes_count")
      .eq("id", id)
      .single();

    if (submissionError || !submission) {
      return NextResponse.json(
        { error: "Submission not found" },
        { status: 404 }
      );
    }

    // Check if already liked
    const { data: existingLike } = await supabase
      .from("likes")
      .select("id")
      .eq("submission_id", id)
      .eq("user_discord_id", user_discord_id)
      .single();

    if (existingLike) {
      return NextResponse.json(
        { error: "Already liked", already_liked: true, likes_count: submission.likes_count },
        { status: 409 }
      );
    }

    // Insert like
    const { error: likeError } = await supabase
      .from("likes")
      .insert([{ submission_id: id, user_discord_id }]);

    if (likeError) {
      console.error("Like insert error:", likeError);
      return NextResponse.json(
        { error: "Failed to create like", details: likeError.message },
        { status: 500 }
      );
    }

    // Get updated submission with new likes_count
    const { data: updatedSubmission, error: updateError } = await supabase
      .from("submissions")
      .select("likes_count")
      .eq("id", id)
      .single();

    if (updateError) {
      console.error("Update error:", updateError);
      // Fallback: manually increment
      const newCount = submission.likes_count + 1;
      return NextResponse.json({ 
        success: true, 
        likes_count: newCount,
        message: "Like created"
      });
    }

    return NextResponse.json({ 
      success: true, 
      likes_count: updatedSubmission.likes_count,
      message: "Like created"
    });
  } catch (error) {
    console.error("Like error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// DELETE /api/submissions/[id]/like - Unlike a submission
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 }
    );
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const user_discord_id = searchParams.get("user_discord_id");

  if (!user_discord_id) {
    return NextResponse.json(
      { error: "User Discord ID is required" },
      { status: 400 }
    );
  }

  try {
    // Check if submission exists
    const { data: submission, error: submissionError } = await supabase
      .from("submissions")
      .select("id, likes_count")
      .eq("id", id)
      .single();

    if (submissionError || !submission) {
      return NextResponse.json(
        { error: "Submission not found" },
        { status: 404 }
      );
    }

    // Delete like
    const { error: deleteError } = await supabase
      .from("likes")
      .delete()
      .eq("submission_id", id)
      .eq("user_discord_id", user_discord_id);

    if (deleteError) {
      console.error("Delete error:", deleteError);
      return NextResponse.json(
        { error: "Failed to delete like", details: deleteError.message },
        { status: 500 }
      );
    }

    // Get updated submission with new likes_count
    const { data: updatedSubmission, error: updateError } = await supabase
      .from("submissions")
      .select("likes_count")
      .eq("id", id)
      .single();

    if (updateError) {
      console.error("Update error:", updateError);
      // Fallback: manually decrement
      const newCount = Math.max(0, submission.likes_count - 1);
      return NextResponse.json({ 
        success: true, 
        likes_count: newCount,
        message: "Like removed"
      });
    }

    return NextResponse.json({ 
      success: true, 
      likes_count: updatedSubmission.likes_count,
      message: "Like removed"
    });
  } catch (error) {
    console.error("Unlike error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET /api/submissions/[id]/like - Check if user liked a submission
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json(
      { error: "Supabase is not configured" },
      { status: 503 }
    );
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const user_discord_id = searchParams.get("user_discord_id");

  if (!user_discord_id) {
    return NextResponse.json(
      { error: "User Discord ID is required" },
      { status: 400 }
    );
  }

  const { data } = await supabase
    .from("likes")
    .select("id")
    .eq("submission_id", id)
    .eq("user_discord_id", user_discord_id)
    .single();

  return NextResponse.json({ liked: !!data });
}