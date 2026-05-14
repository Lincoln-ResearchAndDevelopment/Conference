import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { keyMembersData } from "@/lib/data/keyMembersData";

export async function GET() {
  const supabase = await createClient();
  
  console.log("[Seed Key Members] Starting migration...");

  // 1. Create table if it doesn't exist (using raw SQL if possible, but we'll try to insert first)
  // Note: Standard Supabase client can't create tables. 
  // This assumes the table was created via Dashboard or Migration tool.
  
  const formattedData = keyMembersData.map((member, index) => ({
    member_id: member.id,
    name: member.name,
    credentials: member.credentials || "",
    role: member.role,
    institution: member.institution,
    image_url: member.imageUrl,
    bio: member.bio,
    display_order: index
  }));

  const { data, error } = await supabase
    .from("key_members")
    .upsert(formattedData, { onConflict: "member_id" });

  if (error) {
    console.error("[Seed Key Members Error]", error);
    return NextResponse.json({ 
      message: "Seeding failed. Ensure 'key_members' table exists with 'member_id' as unique.", 
      error: error
    }, { status: 400 });
  }

  return NextResponse.json({ 
    message: "Key members seeded successfully", 
    count: formattedData.length
  });
}
