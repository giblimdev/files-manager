"use client";

import { setActiveProject } from "@/actions/projectActif";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Project } from "@/lib/generated/prisma/client";
import { useTransition } from "react";

interface ProjectSelectorProps {
  projects: Project[];
  activeProjectId?: string;
}

export function ProjectSelector({
  projects,
  activeProjectId,
}: ProjectSelectorProps) {
  const [isPending, startTransition] = useTransition();

  const handleProjectChange = (projectId: string) => {
    startTransition(async () => {
      await setActiveProject(projectId);
    });
  };

  return (
    <div className="flex items-center gap-4">
      <Select
        value={activeProjectId || ""}
        onValueChange={handleProjectChange}
        disabled={isPending}
      >
        <SelectTrigger className="w-[280px]">
          <SelectValue placeholder="Sélectionner un projet" />
        </SelectTrigger>
        <SelectContent>
          {projects.map((project) => (
            <SelectItem key={project.id} value={project.id}>
              {project.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {isPending && (
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900" />
      )}
    </div>
  );
}
