import { Project } from "@/lib/generated/prisma/client";

export async function fetchProjects(): Promise<Project[]> {
  const response = await fetch("/api/projectRoute");
  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function createProject(data: {
  name: string;
  description?: string;
}): Promise<Project> {
  const response = await fetch("/api/projectRoute", {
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

export async function updateProject(
  id: string,
  data: Partial<Project>
): Promise<Project> {
  const response = await fetch(`/api/projectRoute/${id}`, {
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

export async function deleteProject(id: string): Promise<void> {
  const response = await fetch(`/api/projectRoute/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.error);
  }
}
