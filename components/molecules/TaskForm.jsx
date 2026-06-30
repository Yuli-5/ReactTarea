"use client";

import { useState } from "react";
import TextInput from "../atoms/TextInput";
import Button from "../atoms/Button";

export default function TaskForm({ onAdd }) {
  const [draft, setDraft] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onAdd(text);
    setDraft("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <TextInput
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Tarea"
      />
      <Button type="submit">Crear nuevo</Button>
    </form>
  );
}
