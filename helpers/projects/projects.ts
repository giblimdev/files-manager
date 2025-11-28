"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getProjects() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [
        {
          order: "asc",
        },
        {
          createdAt: "desc",
        },
      ],
    });
    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw new Error("Failed to fetch projects");
  }
}

export async function createProject(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;

    if (!name?.trim()) {
      throw new Error("Project name is required");
    }

    // Calculer l'ordre automatiquement
    const highestOrderProject = await prisma.project.findFirst({
      orderBy: { order: "desc" },
    });

    const newOrder = highestOrderProject ? highestOrderProject.order + 1 : 0;

    const project = await prisma.project.create({
      data: {
        name: name.trim(),
        description: description?.trim() || "",
        order: newOrder,
      },
    });

    revalidatePath("/projects");
    return project;
  } catch (error) {
    console.error("Error creating project:", error);
    throw new Error("Failed to create project");
  }
}
