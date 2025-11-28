"use client";

import { useState } from "react";
import { FileWithChildren } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Folder, FileText, MoreVertical } from "lucide-react";

interface FileContainerProps {
  files: FileWithChildren[];
  projectId: string;
  onFileSelect: (file: FileWithChildren) => void;
}

export function FileContainer({
  files,
  projectId,
  onFileSelect,
}: FileContainerProps) {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, fileId: string) => {
    setDraggedItem(fileId);
    e.dataTransfer.setData("text/plain", fileId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetFolderId?: string) => {
    e.preventDefault();
    if (!draggedItem) return;

    // Implémenter la logique de déplacement ici
    console.log(`Moving ${draggedItem} to ${targetFolderId}`);

    setDraggedItem(null);
  };

  const getFileIcon = (fileType: string, mimeType?: string) => {
    if (fileType === "dossier")
      return <Folder className="h-5 w-5 text-blue-500" />;

    switch (mimeType) {
      case "text/typescript":
      case "text/javascript":
        return <FileText className="h-5 w-5 text-yellow-500" />;
      case "application/json":
        return <FileText className="h-5 w-5 text-green-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {files.map((file) => (
        <Card
          key={file.id}
          draggable
          onDragStart={(e) => handleDragStart(e, file.id)}
          onDragOver={handleDragOver}
          onDrop={(e) =>
            handleDrop(e, file.type === "dossier" ? file.id : undefined)
          }
          className="cursor-move hover:shadow-md transition-shadow"
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div
                className="flex items-center gap-3 flex-1 cursor-pointer"
                onClick={() => onFileSelect(file)}
              >
                {getFileIcon(file.type, file.mimeType)}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium truncate">{file.name}</h3>
                  <p className="text-sm text-muted-foreground capitalize">
                    {file.fileType}
                  </p>
                </div>
              </div>

              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>

            {file.type === "dossier" &&
              file.children &&
              file.children.length > 0 && (
                <div className="mt-3 pl-8">
                  <FileContainer
                    files={file.children}
                    projectId={projectId}
                    onFileSelect={onFileSelect}
                  />
                </div>
              )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
