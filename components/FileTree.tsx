import { FileWithChildren } from "@/types";
import { FileNode } from "./FileNode";

interface FileTreeProps {
  files: FileWithChildren[];
  projectId: string;
}

export function FileTree({ files, projectId }: FileTreeProps) {
  if (files.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Aucun fichier ou dossier créé
      </div>
    );
  }

  return (
    <div className="border rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">Arborescence des fichiers</h2>
      <div className="space-y-1">
        {files.map((file) => (
          <FileNode key={file.id} file={file} projectId={projectId} level={0} />
        ))}
      </div>
    </div>
  );
}
