import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import { auth } from "@/lib/auth";

interface Params {
  params: Promise<{ idOrSlug: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { idOrSlug } = await params;
  try {
    await connectDB();
    const isId = Types.ObjectId.isValid(idOrSlug);
    const query = isId ? { _id: idOrSlug } : { slug: idOrSlug };
    const project = await Project.findOne({ ...query, published: true }).lean();
    if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(project);
  } catch {
    return NextResponse.json({ error: "Failed to fetch project" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { idOrSlug } = await params;
  try {
    await connectDB();
    const body = await request.json();
    const isId = Types.ObjectId.isValid(idOrSlug);
    const query = isId ? { _id: idOrSlug } : { slug: idOrSlug };
    const project = await Project.findOneAndUpdate(query, body, { new: true });
    if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(project);
  } catch {
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { idOrSlug } = await params;
  try {
    await connectDB();
    const isId = Types.ObjectId.isValid(idOrSlug);
    const query = isId ? { _id: idOrSlug } : { slug: idOrSlug };
    await Project.findOneAndDelete(query);
    return NextResponse.json({ message: "Deleted" });
  } catch {
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
