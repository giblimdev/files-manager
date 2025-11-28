import { NextRequest } from "next/server";
import { getProjects, createProject } from "@/actions/projects";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const projects = await getProjects();
    return Response.json(projects);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const project = await createProject(formData);
    return Response.json(project);
  } catch (error) {
    return Response.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
