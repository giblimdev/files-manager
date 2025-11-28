import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface Params {
  params: {
    id: string;
  };
}

// GET /api/projectRoute/[id]
export async function GET(request: Request, { params }: Params) {
  const { id } = params;
  try {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        items: true, // inclure les items associés au projet si besoin
      },
    });
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}

// DELETE /api/projectRoute/[id]
export async function DELETE(request: Request, { params }: Params) {
  const { id } = params;
  try {
    await prisma.project.delete({
      where: { id },
    });
    return NextResponse.json({ message: "Project deleted" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}

// PATCH /api/projectRoute/[id]
export async function PATCH(request: Request, { params }: Params) {
  const { id } = params;
  try {
    const data = await request.json();

    // Exemple simple de champs modifiables : name, description, status
    const updatedProject = await prisma.project.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        status: data.status,
        updatedAt: new Date(),
      },
    });
    return NextResponse.json(updatedProject);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}
