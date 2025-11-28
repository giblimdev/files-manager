"use client";

import { useState } from "react";
import { FileWithChildren } from "@/types";
import { Button } from "@/components/ui/button";
import { ChevronRight, File, Folder } from "lucide-react";
import { cn } from "@/lib/utils";
import { FileForm } from "./FileForm";
import { deleteFile } from "@/actions/files";

interface FileNodeProps {
  file: FileWithChildren;
  projectId: string;
  level: number;
}

export function FileNode({ file, projectId, level }: FileNodeProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const hasChildren = file.children && file.children.length > 0;
  const isFolder = file.type === "dossier";

  const handleDelete = async () => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")) {
      await deleteFile(file.id);
    }
  };

  if (isEditing) {
    return <FileForm file={file} onCancel={() => setIsEditing(false)} />;
  }

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-2 p-2 hover:bg-accent rounded-md",
          `ml-${level * 4}`
        )}
      >
        {isFolder && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="h-6 w-6 p-0"
          >
            <ChevronRight
              className={cn(
                "h-4 w-4 transition-transform",
                isExpanded && "rotate-90"
              )}
            />
          </Button>
        )}

        {isFolder ? (
          <Folder className="h-4 w-4 text-blue-500" />
        ) : (
          <File className="h-4 w-4 text-gray-500" />
        )}

        <span className="flex-1 text-sm">{file.name}</span>

        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="h-6 w-6 p-0"
          >
            ✏️
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            className="h-6 w-6 p-0 text-destructive"
          >
            🗑️
          </Button>
        </div>
      </div>

      {isExpanded && hasChildren && (
        <div className="mt-1">
          {file.children.map((child) => (
            <FileNode
              key={child.id}
              file={child}
              projectId={projectId}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
