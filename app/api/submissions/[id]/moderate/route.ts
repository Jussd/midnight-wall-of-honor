import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Handle POST requests (used by admin dashboard)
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
  const { action } = body;

  // Map action to status
  const statusMap: Record<string, string> = {
    approve: 'approved',
    reject: 'rejected'
  };

  const status = statusMap[action];

  // Validate status
  if (!status || !["approved", "rejected"].includes(status)) {
    return NextResponse.json(
      { error: "Invalid action. Must be 'approve' or 'reject'" },
      { status: 400 }
    );
  }

  // Update submission status
  const { data, error } = await supabase
    .from("submissions")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error('Moderation error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ 
    success: true, 
    data,
    message: `Submission ${status}` 
  });
}

// Handle PATCH requests (for compatibility)
export async function PATCH(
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
  const { status } = body;

  // Validate status
  if (!["approved", "rejected"].includes(status)) {
    return NextResponse.json(
      { error: "Invalid status. Must be 'approved' or 'rejected'" },
      { status: 400 }
    );
  }

  // Update submission status
  const { data, error } = await supabase
    .from("submissions")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ 
    success: true, 
    data,
    message: `Submission ${status}` 
  });
}
