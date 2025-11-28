//@components/FilesManager.tsx
"use client";

import { useState, useEffect } from "react";
import { File, Project } from "@/lib/generated/prisma/client";
import { Plus, Trash2, FileText, Folder } from "lucide-react";

interface FilesManagerProps {
  project: Project;
}

// Mock function - à remplacer par vos appels API
const mockGetFiles = async (projectId: string): Promise<File[]> => [];

export default function FilesManager({ project }: FilesManagerProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFiles = async () => {
      try {
        // Ici vous récupérerez les fichiers via les items du projet
        const filesData = await mockGetFiles(project.id);
        setFiles(filesData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadFiles();
  }, [project.id]);

  return (
    <div className="bg-white p-6 rounded-lg border">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold">
            Fichiers du projet:{" "}
            <span className="text-blue-600">{project.name}</span>
          </h2>
          <p className="text-gray-600">
            Gérez les fichiers associés à ce projet
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg">
          <Plus size={20} />
          Nouveau fichier
        </button>
      </div>

      {loading ? (
        <div>Chargement des fichiers...</div>
      ) : files.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <FileText className="mx-auto mb-4" size={48} />
          <p>Aucun fichier dans ce projet</p>
        </div>
      ) : (
        <div className="space-y-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex items-center gap-3">
                {file.type === "dossier" ? (
                  <Folder className="text-blue-500" />
                ) : (
                  <FileText className="text-gray-500" />
                )}
                <div>
                  <h3 className="font-medium">{file.name}</h3>
                  <p className="text-sm text-gray-600">
                    {file.fileType} • {file.mimeType}
                  </p>
                </div>
              </div>
              <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
