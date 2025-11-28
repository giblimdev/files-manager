//@/helpers/projects/projectId.ts
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Project } from "@/lib/generated/prisma/client";

export async function updateProject(
  projectId: string,
  formData: FormData
): Promise<Project> {
  try {
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;

    if (!name?.trim()) {
      throw new Error("Project name is required");
    }

    const project = await prisma.project.update({
      where: { id: projectId },
      data: {
        name: name.trim(),
        description: description?.trim() || "",
      },
      include: {
        items: true,
      },
    });

    revalidatePath("/projects");
    return project;
  } catch (error) {
    console.error("Error updating project:", error);
    throw new Error("Failed to update project");
  }
}

export async function deleteProject(projectId: string): Promise<void> {
  try {
    // First, check if project has items
    const projectWithItems = await prisma.project.findUnique({
      where: { id: projectId },
      include: { items: true },
    });

    if (projectWithItems?.items && projectWithItems.items.length > 0) {
      throw new Error(
        "Cannot delete project with existing items. Please delete items first."
      );
    }

    await prisma.project.delete({
      where: { id: projectId },
    });

    revalidatePath("/projects");
  } catch (error) {
    console.error("Error deleting project:", error);
    throw error; // Re-throw to handle in component
  }
}
