// File: /components/projects/ProjectsManager.tsx
// Description: Composant React de gestion des projets avec création, modification, suppression,
// recherche, affichage sous forme de carte et intégration Shadcn UI + actions Prisma.

"use client";

import React, { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  FolderOpen,
  Edit,
  Files,
  Search,
  Calendar,
  Loader2,
  MoreVertical,
} from "lucide-react";
import Link from "next/link";
import { Project } from "@/lib/generated/prisma/client";

// Shadcn UI Components
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

// Actions
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "@/actions/projects";

export default function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const projectsData = await getProjects();
      setProjects(projectsData);
    } catch {
      toast.error("Erreur lors du chargement des projets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // Gestion création projet avec FormData depuis form onSubmit
  const handleCreateProject = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setActionLoading("create");
    const toastId = toast.loading("Création du projet en cours...");

    try {
      await createProject(formData);
      setIsCreateOpen(false);
      await loadProjects();
      toast.success("Projet créé avec succès", { id: toastId });
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la création du projet", {
        id: toastId,
      });
    } finally {
      setActionLoading(null);
    }
  };

  // Gestion mise à jour projet
  const handleUpdateProject = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    if (!selectedProject) return;

    const formData = new FormData(event.currentTarget);
    setActionLoading(`update-${selectedProject.id}`);
    const toastId = toast.loading("Modification du projet en cours...");

    try {
      await updateProject(selectedProject.id, formData);
      setIsEditOpen(false);
      setSelectedProject(null);
      await loadProjects();
      toast.success("Projet modifié avec succès", { id: toastId });
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la modification du projet", {
        id: toastId,
      });
    } finally {
      setActionLoading(null);
    }
  };

  // Gestion suppression projet
  const handleDeleteProject = async () => {
    if (!selectedProject) return;

    setActionLoading(`delete-${selectedProject.id}`);
    const toastId = toast.loading("Suppression du projet en cours...");

    try {
      await deleteProject(selectedProject.id);
      setIsDeleteOpen(false);
      setSelectedProject(null);
      await loadProjects();
      toast.success("Projet supprimé avec succès", { id: toastId });
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la suppression du projet", {
        id: toastId,
      });
    } finally {
      setActionLoading(null);
    }
  };

  // Filtrage projets par recherche
  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Toaster intégré */}
      <Toaster richColors position="top-right" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion des Projets
          </h1>
          <p className="text-muted-foreground">Créez et gérez vos projets</p>
        </div>

        {/* Dialog création projet */}
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="sm:w-auto w-full">
              <Plus className="w-4 h-4 mr-2" />
              Nouveau projet
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Créer un nouveau projet</DialogTitle>
              <DialogDescription>
                Ajoutez un nouveau projet pour organiser vos fichiers et
                documents.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateProject}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom du projet *</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Entrez le nom du projet"
                    required
                    disabled={actionLoading === "create"}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Description du projet (optionnelle)"
                    rows={3}
                    disabled={actionLoading === "create"}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateOpen(false)}
                  disabled={actionLoading === "create"}
                >
                  Annuler
                </Button>
                <Button type="submit" disabled={actionLoading === "create"}>
                  {actionLoading === "create" && (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  )}
                  Créer le projet
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Barre de recherche */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Rechercher un projet..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Grille des projets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-2">
                  <FolderOpen className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg line-clamp-1">
                    {project.name}
                  </CardTitle>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/projects/${project.id}/files`}>
                        <Files className="h-4 w-4 mr-2" />
                        Gérer les fichiers
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        setSelectedProject(project);
                        setIsEditOpen(true);
                      }}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Modifier
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        setSelectedProject(project);
                        setIsDeleteOpen(true);
                      }}
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardDescription className="line-clamp-2">
                {project.description || "Aucune description"}
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-3">
              <div className="flex items-center text-sm text-muted-foreground space-x-1">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(project.createdAt).toLocaleDateString("fr-FR")}
                </span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link
                  href={`/projects/${project.id}/files`}
                  className="flex items-center"
                >
                  <Files className="h-4 w-4 mr-2" />
                  Ouvrir
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Dialog modification projet */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier le projet</DialogTitle>
            <DialogDescription>
              Modifiez les informations de votre projet.
            </DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <form onSubmit={handleUpdateProject}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Nom du projet *</Label>
                  <Input
                    id="edit-name"
                    name="name"
                    defaultValue={selectedProject.name}
                    required
                    disabled={actionLoading === `update-${selectedProject.id}`}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-description">Description</Label>
                  <Textarea
                    id="edit-description"
                    name="description"
                    defaultValue={selectedProject.description || ""}
                    rows={3}
                    disabled={actionLoading === `update-${selectedProject.id}`}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEditOpen(false);
                    setSelectedProject(null);
                  }}
                  disabled={actionLoading === `update-${selectedProject.id}`}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  disabled={actionLoading === `update-${selectedProject.id}`}
                >
                  {actionLoading === `update-${selectedProject.id}` && (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  )}
                  Modifier
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog suppression projet */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer ce projet ? Cette action est
              irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setIsDeleteOpen(false);
                setSelectedProject(null);
              }}
              disabled={actionLoading === `delete-${selectedProject?.id}`}
            >
              Annuler
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteProject}
              disabled={actionLoading === `delete-${selectedProject?.id}`}
            >
              {actionLoading === `delete-${selectedProject?.id}` ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
