import { getActiveProject } from "@/actions/projectActif";
import { getProjects } from "@/actions/projects";
import { getFiles } from "@/actions/files";
import { ProjectSelector } from "@/components/ProjectSelector";
import { FileTree } from "@/components/FileTree";
import { FileForm } from "@/components/FileForm";

export default async function FileManagerPage() {
  const [activeProjectId, projects, files] = await Promise.all([
    getActiveProject(),
    getProjects(),
    getActiveProject() ? getFiles(activeProjectId!) : Promise.resolve([]),
  ]);

  const activeProject = projects.find((p) => p.id === activeProjectId);

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gestion des fichiers</h1>
        <ProjectSelector
          projects={projects}
          activeProjectId={activeProjectId}
        />
      </div>

      {activeProject ? (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <FileTree files={files} projectId={activeProjectId!} />
          </div>
          <div>
            <FileForm
              projectId={activeProjectId!}
              projectName={activeProject.name}
            />
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-4">
            Sélectionnez un projet pour commencer
          </h2>
          <p className="text-muted-foreground">
            Choisissez un projet existant ou créez-en un nouveau dans la section
            Gérer les projets
          </p>
        </div>
      )}
    </div>
  );
}
