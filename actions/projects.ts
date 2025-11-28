//@/actions/projects.ts

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getProjects() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
    });
    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw new Error("Failed to fetch projects");
  }
}

export async function getProject(id: string) {
  try {
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        items: {
          orderBy: { createdAt: "asc" },
        },
      },
    });
    if (!project) {
      // UX : retourner une erreur visible si le projet n'existe pas
      throw new Error("Project not found");
    }
    return project;
  } catch (error) {
    console.error("Error fetching project:", error);
    throw new Error("Failed to fetch project");
  }
}

export async function createProject(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  if (!name || name.trim() === "") {
    throw new Error("Project name is required");
  }

  try {
    // Créer projet avec valeurs nettoyées
    const project = await prisma.project.create({
      data: {
        name: name.trim(),
        description: description?.trim() || null,
      },
    });

    // Refresh UX en revalidant la liste des projets
    revalidatePath("/ProjectManager");
    return project;
  } catch (error) {
    console.error("Error creating project:", error);
    throw new Error("Failed to create project");
  }
}

export async function updateProject(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  if (!name || name.trim() === "") {
    throw new Error("Project name is required");
  }

  try {
    const project = await prisma.project.update({
      where: { id },
      data: {
        name: name.trim(),
        description: description?.trim() || null,
      },
    });

    // Mise à jour UX : revalidation des listes liées
    revalidatePath("/ProjectManager");
    revalidatePath("/FileManager");

    return project;
  } catch (error) {
    console.error("Error updating project:", error);
    throw new Error("Failed to update project");
  }
}

export async function deleteProject(id: string) {
  try {
    // Suppression d'abord des fichiers associés aux items du projet
    // Attention : votre relation dans le schéma montre que File a projectId, pas itemId
    await prisma.file.deleteMany({
      where: { projectId: id },
    });

    // Suppression du projet
    await prisma.project.delete({
      where: { id },
    });

    // Rafraîchir les listes concernées
    revalidatePath("/ProjectManager");
    revalidatePath("/FileManager");
  } catch (error) {
    console.error("Error deleting project:", error);
    throw new Error("Failed to delete project");
  }
}
