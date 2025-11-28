import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { File } from "@/lib/generated/prisma/client";

export async function setActiveProject(projectId: string) {
  const cookieStore = await cookies();
  cookieStore.set("activeProjectId", projectId, {
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 1 semaine
  });

  revalidatePath("/FileManager");
}

export async function getActiveProject() {
  const cookieStore = await cookies();
  return cookieStore.get("activeProjectId")?.value;
}

interface ReorderFilesData {
  draggedId: string;
  targetParentId: string | null;
  newIndex: number;
}

export async function reorderFiles(data: ReorderFilesData) {
  const { draggedId, targetParentId, newIndex } = data;

  try {
    // Récupérer le fichier déplacé
    const draggedFile = await prisma.file.findUnique({
      where: { id: draggedId },
    });

    if (!draggedFile) {
      throw new Error("File not found");
    }

    // Récupérer les fichiers frères dans le dossier parent cible
    const siblingFiles = await prisma.file.findMany({
      where: { parentId: targetParentId },
      orderBy: { order: "asc" },
    });

    // Supprimer le fichier déplacé de la liste des frères
    const reorderedFiles = siblingFiles.filter((f) => f.id !== draggedId);

    // Insérer le fichier déplacé à la nouvelle position
    reorderedFiles.splice(newIndex, 0, draggedFile);

    // Mettre à jour le parent et l'ordre pour chaque fichier dans la liste
    const updatePromises = reorderedFiles.map((file: File, index: number) =>
      prisma.file.update({
        where: { id: file.id },
        data: {
          parentId: targetParentId || null,
          order: index,
          updatedAt: new Date(),
        },
      })
    );

    await Promise.all(updatePromises);

    // Revalider la page de gestion des fichiers
    revalidatePath("/FileManager");
  } catch (error) {
    console.error("Error reordering files:", error);
    throw new Error("Failed to reorder files");
  }
}
