//@/services / fileService.ts;
import { File } from "@/lib/generated/prisma/client";

export async function fetchFiles(projectId: string): Promise<File[]> {
  const response = await fetch(`/api/fileRoute?projectId=${projectId}`);
  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function createFile(data: {
  name: string;
  type: "dossier" | "fichier";
  fileType: string;
  mimeType?: string;
  role?: string;
  content: string;
  parentId?: string;
  itemId: string;
}): Promise<File> {
  const response = await fetch("/api/fileRoute", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function updateFile(
  id: string,
  data: Partial<File>
): Promise<File> {
  const response = await fetch(`/api/fileRoute/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function deleteFile(id: string): Promise<void> {
  const response = await fetch(`/api/fileRoute/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error);
  }
}
