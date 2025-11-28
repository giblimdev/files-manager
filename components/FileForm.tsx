"use client";

import { useState } from "react";
import { useActionState } from "react";
import { createFile, updateFile } from "@/actions/files";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileFormData } from "@/types";
import { File } from "@/lib/generated/prisma/client";

interface FileFormProps {
  projectId: string;
  projectName?: string;
  file?: File;
  onCancel?: () => void;
}

const fileTypes = [
  "page",
  "composant",
  "lib",
  "type",
  "use",
  "store",
  "hook",
  "config",
  "doc",
  "data",
  "other",
];

const mimeTypes = [
  "text/plain",
  "text/typescript",
  "text/javascript",
  "application/json",
  "text/css",
  "text/markdown",
];

export function FileForm({
  projectId,
  projectName,
  file,
  onCancel,
}: FileFormProps) {
  const [state, action, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const data: FileFormData = {
        name: formData.get("name") as string,
        type: (formData.get("type") as "dossier" | "fichier") || "fichier",
        fileType: formData.get("fileType") as string,
        mimeType: formData.get("mimeType") as string,
        role: formData.get("role") as string,
        content: formData.get("content") as string,
        parentId: formData.get("parentId") as string,
        itemId: projectId,
      };

      try {
        if (file) {
          await updateFile(file.id, data);
        } else {
          await createFile(data);
        }
        return { success: true };
      } catch (error) {
        return { error: (error as Error).message };
      }
    },
    null
  );

  const [type, setType] = useState<"dossier" | "fichier">(
    file?.type || "fichier"
  );

  return (
    <div className="border rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">
        {file ? "Modifier" : "Nouvel élément"}
      </h2>

      <form action={action} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Nom</label>
          <Input
            name="name"
            defaultValue={file?.name}
            placeholder="Nom du fichier ou dossier"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium">Type</label>
          <Select
            name="type"
            value={type}
            onValueChange={(v: "dossier" | "fichier") => setType(v)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dossier">Dossier</SelectItem>
              <SelectItem value="fichier">Fichier</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium">Catégorie</label>
          <Select name="fileType" defaultValue={file?.fileType}>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner une catégorie" />
            </SelectTrigger>
            <SelectContent>
              {fileTypes.map((ft) => (
                <SelectItem key={ft} value={ft}>
                  {ft}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {type === "fichier" && (
          <>
            <div>
              <label className="text-sm font-medium">Type MIME</label>
              <Select name="mimeType" defaultValue={file?.mimeType || ""}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un type MIME" />
                </SelectTrigger>
                <SelectContent>
                  {mimeTypes.map((mt) => (
                    <SelectItem key={mt} value={mt}>
                      {mt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium">Contenu</label>
              <Textarea
                name="content"
                defaultValue={file?.content}
                placeholder="Contenu du fichier"
                rows={10}
                className="font-mono text-sm"
              />
            </div>
          </>
        )}

        <div className="flex gap-2 pt-4">
          <Button type="submit" disabled={isPending}>
            {isPending ? "Enregistrement..." : file ? "Modifier" : "Créer"}
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Annuler
            </Button>
          )}
        </div>

        {state?.error && (
          <p className="text-sm text-destructive">{state.error}</p>
        )}

        {state?.success && (
          <p className="text-sm text-green-600">Enregistré avec succès !</p>
        )}
      </form>
    </div>
  );
}
