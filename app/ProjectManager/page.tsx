import { getProjects } from "@/actions/projects";
import { ProjectForm } from "@/components/ProjectForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ProjectManagerPage() {
  const projects = await getProjects();

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Gestion des projets</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Nouveau projet</CardTitle>
          </CardHeader>
          <CardContent>
            <ProjectForm project={project} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Projets existants ({projects.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="flex justify-between items-center p-4 border rounded-lg"
                >
                  <div>
                    <h3 className="font-semibold">{project.name}</h3>
                    {project.description && (
                      <p className="text-sm text-muted-foreground">
                        {project.description}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Créé le {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <ProjectForm project={project} />
                </div>
              ))}

              {projects.length === 0 && (
                <p className="text-center text-muted-foreground py-8">
                  Aucun projet créé
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
