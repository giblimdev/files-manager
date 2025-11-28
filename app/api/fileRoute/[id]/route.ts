import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  try {
    const { id } = await params;
    const file = await prisma.file.findUnique({
      where: { id },
      include: {
        children: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!file) {
      return Response.json(
        { success: false, error: "File not found" },
        { status: 404 }
      );
    }

    return Response.json({ success: true, data: file });
  } catch (error) {
    return Response.json(
      { success: false, error: "Failed to fetch file" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  try {
    const { id } = await params;
    const body = await request.json();

    const file = await prisma.file.update({
      where: { id },
      data: body,
    });

    return Response.json({ success: true, data: file });
  } catch (error) {
    return Response.json(
      { success: false, error: "Failed to update file" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  try {
    const { id } = await params;

    // Fonction récursive pour supprimer les enfants
    const deleteFileWithChildren = async (fileId: string) => {
      const children = await prisma.file.findMany({
        where: { parentId: fileId },
      });

      for (const child of children) {
        await deleteFileWithChildren(child.id);
      }

      await prisma.file.delete({
        where: { id: fileId },
      });
    };

    await deleteFileWithChildren(id);

    return Response.json({ success: true });
  } catch (error) {
    return Response.json(
      { success: false, error: "Failed to delete file" },
      { status: 500 }
    );
  }
}
