import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import { auth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const typology = searchParams.get("typology");
    const size = searchParams.get("size");
    const sustainability = searchParams.get("sustainability");
    const featured = searchParams.get("featured");
    const tags = searchParams.get("tags");
    
    // Step 4 enhancements
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "12", 10);

    const query: Record<string, unknown> = { published: true };
    if (typology) query.typology = typology;
    if (size) query.size = size;
    if (sustainability) query.sustainability = sustainability;
    if (featured === "true") query.featured = true;
    if (category) query.category = category;
    if (tags) {
      query.tags = { $in: tags.split(",").map(t => t.trim()) };
    }
    
    if (search) {
      const regex = new RegExp(search, "i");
      query.$or = [
        { "title.en": regex },
        { "title.ar": regex },
        { "title.fr": regex },
        { "description.en": regex },
        { "location.en": regex },
        { tags: regex }
      ];
    }

    const skip = (page - 1) * limit;
    
    const [projects, total] = await Promise.all([
      Project.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Project.countDocuments(query)
    ]);

    return NextResponse.json({
      data: projects,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const body = await request.json();
    const project = await Project.create(body);
    return NextResponse.json(project, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
