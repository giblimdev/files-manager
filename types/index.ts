export type FileWithChildren = File & {
  children: FileWithChildren[];
};

export type FileFormData = {
  name: string;
  type: "dossier" | "fichier";
  fileType: string;
  mimeType?: string;
  role?: string;
  content: string;
  parentId?: string;
  itemId: string;
};

export type ReorderFilesData = {
  draggedId: string;
  targetParentId?: string;
  newIndex: number;
};

export type ProjectFormData = {
  name: string;
  description?: string;
};
