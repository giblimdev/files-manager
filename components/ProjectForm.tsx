//@/components/ProjectForm.tsx
"use client";

import React, { useState } from "react";

interface ProjectFormProps {
  initialName?: string;
  initialDescription?: string;
  onSubmit: (data: { name: string; description: string }) => void;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({
  initialName = "",
  initialDescription = "",
  onSubmit,
}) => {
  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState(initialDescription);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, description });
  };

  return (
    <form onSubmit={handleSubmit} className="project-form">
      <div>
        <label htmlFor="name">Nom du projet</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Entrez le nom du projet"
        />
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Entrez une description (optionnelle)"
        />
      </div>
      <button type="submit">Créer / Mettre à jour</button>
    </form>
  );
};
